export default function VoiceInput({ onText }) {
  const startListening = async () => {
    // 1️⃣ Check browser support
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("❌ Voice recognition is not supported in this browser.");
      return;
    }

    // 2️⃣ Check microphone permission (if supported)
    if (navigator.permissions) {
      try {
        const permission = await navigator.permissions.query({
          name: "microphone",
        });

        if (permission.state === "denied") {
          alert(
            "🎤 Microphone access is blocked.\n\nPlease enable it from:\nBrowser Settings → Privacy → Microphone → Allow"
          );
          return;
        }
        // if state is 'granted' or 'prompt', continue
      } catch {
        // Some browsers may throw — ignore and continue
      }
    }

    // 3️⃣ Start voice recognition
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN"; // 🇮🇳 Best for Hinglish & Indian Accents
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onstart = () => {
      console.log("🎤 Listening...");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onText(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Voice error:", event.error);

      if (event.error === "not-allowed") {
        alert(
          "🎤 Microphone permission denied.\n\nPlease allow microphone access and try again."
        );
      } else {
        alert("Voice error: " + event.error);
      }
    };

    recognition.onend = () => {
      console.log("🛑 Voice stopped");
    };
  };

  return (
    <button
      onClick={startListening}
      className="bg-purple-600 text-white px-4 py-2 rounded"
    >
      🎤 Speak
    </button>
  );
}
