import { useState } from "react";
import { askAI } from "../api/ai.api";
import VoiceInput from "../components/VoiceInput";
import ChatBox from "../components/ChatBox";
import Navbar from "../components/Navbar";
import KnowledgeForm from "../components/KnowledgeForm";
import AlwaysOnAssistant from "../components/AlwaysOnAssistant";

export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [assistantOn, setAssistantOn] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // 🔊 AI speaks response
  const speak = (text) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";

    setIsSpeaking(true);

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsProcessing(false); // 🔓 unlock next voice
    };

    window.speechSynthesis.speak(utterance);
  };

  // 🤖 Send message to API (text OR voice)
  const ask = async (message) => {
    if (!message || loading || isProcessing) return;

    setIsProcessing(true);
    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setLoading(true);

    try {
      const res = await askAI({
        message,
        inputType: "voice", // ✅ VOICE AUTO SENT
      });

      const aiText = res?.data?.data || "No response";

      setMessages((prev) => [...prev, { role: "ai", text: aiText }]);
      speak(aiText);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "❌ Failed to respond." },
      ]);
      setIsProcessing(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      {/* 🎤 ALWAYS-ON VOICE ASSISTANT */}
      <AlwaysOnAssistant
        enabled={assistantOn}
        isSpeaking={isSpeaking}
        onFinalCommand={ask}
      />

      <div className="p-6 max-w-3xl mx-auto">
        <ChatBox messages={messages} />

        {/* Manual input still works */}
        <textarea
          className="border w-full p-3 mt-3 rounded"
          rows="2"
          placeholder="Type or speak naturally…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              ask(input);
            }
          }}
        />

        <div className="flex gap-3 mt-3 flex-wrap">
          <button
            onClick={() => ask(input)}
            disabled={loading}
            className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

          {/* One-time voice input still works */}
          <VoiceInput
            onText={(text) => {
              setInput(text);
              setTimeout(() => ask(text), 300);
            }}
          />

          {/* Always-on toggle */}
          <button
            onClick={() => setAssistantOn((v) => !v)}
            className={`px-4 py-2 rounded text-white ${
              assistantOn ? "bg-red-600" : "bg-green-600"
            }`}
          >
            {assistantOn ? "Stop Assistant" : "Start Assistant"}
          </button>
        </div>

        <KnowledgeForm />
      </div>
    </>
  );
}
