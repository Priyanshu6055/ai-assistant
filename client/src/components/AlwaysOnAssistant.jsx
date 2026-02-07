import { useEffect, useRef } from "react";

export default function AlwaysOnAssistant({
  enabled,
  isSpeaking,
  isProcessing,
  onFinalCommand,
  silenceDelay = 900,
  minWords = 3, // 🔑 ignore weak phrases
}) {
  const recognitionRef = useRef(null);
  const bufferRef = useRef("");
  const silenceTimerRef = useRef(null);
  const activeRef = useRef(false);
  const lockedRef = useRef(false); // 🔒 conversation lock
  const watchdogRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      cleanup();
      return;
    }

    startListening();
    startWatchdog();

    return () => cleanup();
    // eslint-disable-next-line
  }, [enabled]);

  /* ---------------- LISTEN ---------------- */

  const startListening = () => {
    if (activeRef.current || lockedRef.current || isSpeaking) return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-IN"; // 🇮🇳 Best for mixed Hindi-English

    recognition.onresult = (event) => {
      if (!enabled || isSpeaking || lockedRef.current) return;

      const text =
        event.results[event.results.length - 1][0].transcript.trim();

      console.log("🎤 Heard:", text);
      bufferRef.current += " " + text;

      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = setTimeout(handleSilence, silenceDelay);
    };

    recognition.onerror = (e) => {
      if (e.error === "no-speech") {
        handleSilence();
        return;
      }
      if (e.error === "aborted") return;
      console.error("Speech error:", e.error);
    };

    recognition.onend = () => {
      activeRef.current = false;
    };

    recognition.start();
    recognitionRef.current = recognition;
    activeRef.current = true;
  };

  /* ---------------- SILENCE ---------------- */

  const handleSilence = () => {
    clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = null;

    const finalText = bufferRef.current.trim();
    bufferRef.current = "";

    const wordCount = finalText.split(/\s+/).length;

    if (wordCount < minWords) {
      // ❌ ignore junk
      return;
    }

    console.log("🚀 Executing command:", finalText);
    lockedRef.current = true; // 🔒 lock conversation
    stopListening();
    onFinalCommand(finalText);

    // 🛡️ Fail-safe: Unlock after 60 seconds if nothing happens (e.g. backend error)
    setTimeout(() => {
      if (lockedRef.current) {
        console.log("🔓 Session timeout - Force unlocking assistant after 60s");
        lockedRef.current = false;
        startListening();
      }
    }, 60000);
  };

  /* ---------------- STOP ---------------- */

  const stopListening = () => {
    activeRef.current = false;
    try {
      recognitionRef.current?.stop();
    } catch { }
    recognitionRef.current = null;
  };

  const cleanup = () => {
    stopListening();
    clearTimeout(silenceTimerRef.current);
    clearInterval(watchdogRef.current);
    lockedRef.current = false;
  };

  /* ---------------- WATCHDOG ---------------- */

  const startWatchdog = () => {
    watchdogRef.current = setInterval(() => {
      if (!enabled) return;
      if (isSpeaking || isProcessing) return; // ⭐ Don't restart if AI is busy
      if (lockedRef.current) return;

      if (!activeRef.current) {
        console.log("🔁 Watchdog restarting mic");
        startListening();
      }
    }, 1000); // 🧘 faster restart
  };

  /* ---------------- RESUME AFTER AI ---------------- */

  useEffect(() => {
    if (!isSpeaking && enabled && !isProcessing) {
      setTimeout(() => {
        if (!isSpeaking && !isProcessing) {
          lockedRef.current = false; // 🔓 unlock after AI speaks & processing done
          startListening();
        }
      }, 500);
    }
    // eslint-disable-next-line
  }, [isSpeaking, isProcessing]);

  return null;
}
