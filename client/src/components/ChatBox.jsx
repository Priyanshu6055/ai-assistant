export default function ChatBox({ messages }) {
  return (
    <div className="border rounded p-4 h-80 overflow-y-auto bg-gray-50">
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`mb-3 ${
            msg.role === "user" ? "text-right" : "text-left"
          }`}
        >
          <div
            className={`inline-block px-4 py-2 rounded ${
              msg.role === "user"
                ? "bg-black text-white"
                : "bg-white border"
            }`}
          >
            {msg.text}
          </div>
        </div>
      ))}
    </div>
  );
}
