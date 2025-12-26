import { useEffect } from "react";

export default function VoiceAssistant({ onCommand }) {
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript.toLowerCase();

      console.log("Heard:", transcript);

      // 🟣 WAKE WORD
      if (transcript.startsWith("assistant")) {
        const command = transcript.replace("assistant", "").trim();
        if (command) onCommand(command);
      }
    };

    recognition.start();

    return () => recognition.stop();
  }, []);

  return null; // invisible assistant
}
