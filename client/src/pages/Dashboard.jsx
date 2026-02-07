import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import VoiceInput from "../components/VoiceInput";
import ChatBox from "../components/ChatBox";
import Navbar from "../components/Navbar";
import AlwaysOnAssistant from "../components/AlwaysOnAssistant";

export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [assistantOn, setAssistantOn] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mode, setMode] = useState("PERSONAL"); // 'PERSONAL' or 'AUTOMATION'
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // 🔄 Pre-load voices (Chrome requires this)
  useEffect(() => {
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // 🧩 Parse AI response (extract text from possible JSON)
  const parseResponse = (raw) => {
    if (!raw) return "";

    // 1. Try to find the MAIN single JSON object
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start !== -1 && end !== -1 && end > start) {
      try {
        const jsonStr = raw.substring(start, end + 1);
        const json = JSON.parse(jsonStr);
        if (json.response) return json.response;
      } catch (e) {
        // failed complete parse, try regex fallback
      }
    }

    // 2. Legacy/Partial: Try to find "response": "..." via regex
    if (raw.includes('"response"')) {
      const match = raw.match(/"response":\s*"([^"]*)"/);
      if (match) return match[1];
    }

    // 3. Clean up raw text
    return raw
      .replace(/\{[\s\S]*?\}/g, "") // Remove all JSON blocks
      .replace(/[{}"]/g, "")
      .replace(/response:\s*/i, "")
      .replace(/actions:\s*\[.*\]/i, "") // Remove actions array literal
      .trim();
  };

  // 🗣️ Streaming TTS Refs
  const speechQueue = useRef([]);
  const isSpeakingRef = useRef(false); // Ref for immediate sync
  const streamBuffer = useRef(""); // To hold incomplete sentences
  const processedStreamLength = useRef(0);

  // 🔊 Core Speak Function (Queue Worker)
  const processSpeechQueue = () => {
    if (isSpeakingRef.current || speechQueue.current.length === 0) return;

    isSpeakingRef.current = true;
    setIsSpeaking(true);

    const text = speechQueue.current.shift();

    // 🧠 Voice Selection (Indian Accent Priority)
    const voices = window.speechSynthesis.getVoices();
    const isHindi = /[\u0900-\u097F]/.test(text);
    let preferredVoice;

    if (isHindi) {
      // 🇮🇳 Hindi Voice for Hindi Text
      preferredVoice = voices.find(v => v.lang === "hi-IN" || v.name.includes("Hindi"));
    } else {
      // 🇮🇳 Indian English Voice for English/Hinglish (User Request)
      preferredVoice = voices.find(v =>
        (v.lang === "en-IN" || v.name.includes("India")) &&
        (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Neerja") || v.name.includes("Prabhat"))
      );

      // Fallback to ANY Indian English voice
      if (!preferredVoice) {
        preferredVoice = voices.find(v => v.lang === "en-IN" || v.name.includes("India"));
      }
    }

    // 🌍 Final Fallback to high-quality Western voices
    if (!preferredVoice) {
      preferredVoice = voices.find(v =>
        (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha")) &&
        v.lang.startsWith("en")
      );
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
      utterance.rate = isHindi ? 0.9 : 1.0;
      utterance.pitch = 1.0;
    }

    utterance.onend = () => {
      isSpeakingRef.current = false;
      if (speechQueue.current.length === 0) {
        setIsSpeaking(false);
        setIsProcessing(false);
      } else {
        processSpeechQueue();
      }
    };

    utterance.onerror = () => {
      isSpeakingRef.current = false;
      processSpeechQueue();
    };

    window.speechSynthesis.speak(utterance);
  };

  // ➕ Add text to speech queue
  const queueSpeech = (text) => {
    if (!text.trim()) return;
    speechQueue.current.push(text.trim());
    processSpeechQueue();
  };

  // 🧹 Clean Partial JSON to Text
  const extractText = (raw) => {
    // Match content inside "response": "..."
    const match = raw.match(/"response"\s*:\s*"((?:[^"\\]|\\.)*)/);
    if (match) return match[1].replace(/\\n/g, "\n").replace(/\\"/g, '"');

    // Fallback for non-JSON raw text
    if (!raw.trim().startsWith("{")) return raw;
    return "";
  };

  // 🤖 Send message to API (Streaming)
  const ask = async (message) => {
    if (!message || loading || isProcessing) return;

    setIsProcessing(true);
    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setLoading(true);

    // Reset TTS state
    window.speechSynthesis.cancel();
    speechQueue.current = [];
    isSpeakingRef.current = false;
    streamBuffer.current = "";
    processedStreamLength.current = 0;

    let streamText = "";
    setMessages((prev) => [...prev, { role: "ai", text: "", isStreaming: true }]);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${import.meta.env.VITE_API_URL}/ai/ask-stream`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ message, mode })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));

              if (data.chunk) {
                streamText += data.chunk; // raw JSON accumulation

                // 🗣️ Streaming TTS Logic
                const currentFnText = extractText(streamText);
                const newContent = currentFnText.slice(processedStreamLength.current);
                processedStreamLength.current = currentFnText.length;

                streamBuffer.current += newContent;

                // Check for sentence delimiters (. ! ? | or newline)
                // We use a lookahead to keep the delimiter with the sentence
                const boundary = /[.!?|]+(?=\s|$)/;
                let match = streamBuffer.current.match(boundary);

                while (match) {
                  const endIdx = match.index + match[0].length;
                  const sentence = streamBuffer.current.slice(0, endIdx);
                  queueSpeech(sentence);

                  streamBuffer.current = streamBuffer.current.slice(endIdx);
                  match = streamBuffer.current.match(boundary);
                }

                setMessages((prev) => {
                  const newMessages = [...prev];
                  const lastMessage = newMessages[newMessages.length - 1];
                  if (lastMessage && lastMessage.role === "ai") {
                    lastMessage.text = parseResponse(streamText); // UI shows everything
                  }
                  return newMessages;
                });
              }

              if (data.done) {
                // Flask remaining buffer
                if (streamBuffer.current.trim()) {
                  queueSpeech(streamBuffer.current);
                }

                setMessages((prev) => {
                  const newMessages = [...prev];
                  const lastMessage = newMessages[newMessages.length - 1];
                  if (lastMessage) lastMessage.isStreaming = false;
                  return newMessages;
                });

                // setIsProcessing(false) is handled by queue onEnd
              }
            } catch (e) {
              console.error("Error parsing stream:", e);
            }
          }
        }
      }
    } catch (err) {
      console.error("Ask error:", err);
      setMessages((prev) => prev.filter((m) => !m.isStreaming));
      setLoading(false);
      setIsProcessing(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] dark:bg-slate-950 font-['Inter',_sans-serif] relative overflow-hidden transition-colors duration-300">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-purple-200/40 dark:bg-purple-900/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-200/40 dark:bg-blue-900/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 pt-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            {(assistantOn || isProcessing || isSpeaking) && (
              <div className="flex gap-1">
                <div className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? "bg-purple-500 animate-bounce" : "bg-green-500 animate-pulse"}`} />
                <div className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? "bg-purple-500 animate-bounce" : "bg-green-500 animate-pulse delay-75"}`} />
                <div className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? "bg-purple-500 animate-bounce" : "bg-green-500 animate-pulse delay-150"}`} />
              </div>
            )}
            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-tighter">
              {isSpeaking ? "AI IS SPEAKING" : isProcessing ? "AI IS THINKING" : assistantOn ? "LISTENING..." : "STANDBY"}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-wider"
          >
            Logout Session
          </button>
        </div>

        <AlwaysOnAssistant
          enabled={assistantOn}
          isSpeaking={isSpeaking}
          isProcessing={isProcessing}
          onFinalCommand={ask}
        />

        <main className="max-w-4xl mx-auto p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden flex flex-col h-[70vh] transition-colors duration-300">
            <div className="flex-1 overflow-y-auto p-4 md:p-6" ref={scrollRef}>
              <ChatBox messages={messages} />
            </div>

            <div className="p-4 md:p-6 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-100 dark:border-white/5 transition-colors duration-300">
              {/* Mode Switcher - Segmented Control */}
              <div className="bg-gray-100/50 dark:bg-slate-800/50 p-1 rounded-xl flex gap-1 mb-4 border border-gray-200/50 dark:border-white/5">
                <button
                  onClick={() => setMode("PERSONAL")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === "PERSONAL"
                    ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-slate-700/50"
                    }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" /><path d="M12 7v5l3 3" /></svg>
                  Personalized Answer
                </button>
                <button
                  onClick={() => setMode("AUTOMATION")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === "AUTOMATION"
                    ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm ring-1 ring-blue-100 dark:ring-blue-900/30"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-slate-700/50"
                    }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></svg>
                  System Automation
                </button>
              </div>

              <div className="relative group">
                <textarea
                  className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 rounded-2xl p-4 pr-14 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 dark:focus:border-purple-500 transition-all resize-none shadow-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 leading-relaxed custom-scrollbar"
                  rows="2"
                  placeholder="Ask me anything..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      ask(input);
                    }
                  }}
                />
                <button
                  onClick={() => ask(input)}
                  disabled={loading || !input.trim()}
                  className="absolute right-3 bottom-3 p-2 bg-gradient-to-br from-gray-900 to-black dark:from-purple-600 dark:to-blue-600 text-white rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 mt-4">
                <VoiceInput
                  onText={(text) => {
                    setInput(text);
                    setTimeout(() => ask(text), 300);
                  }}
                />

                <button
                  onClick={() => setAssistantOn((v) => !v)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${assistantOn
                    ? "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/30 hover:bg-red-100"
                    : "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-100 dark:border-green-900/30 hover:bg-green-100"
                    }`}
                >
                  <div className={`w-2 h-2 rounded-full ${assistantOn ? "bg-red-600 animate-pulse" : "bg-green-600"}`} />
                  {assistantOn ? "Active Listening" : "Start Voice Mode"}
                </button>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
