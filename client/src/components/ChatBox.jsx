import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ChatBox({ messages }) {
  return (
    <div className="space-y-6">
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
        >
          {/* Avatar */}
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "ai"
            ? "bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-md shadow-purple-200 dark:shadow-purple-900/20"
            : "bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-300"
            }`}>
            {msg.role === "ai" ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            )}
          </div>

          <div
            className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm transition-colors ${msg.role === "user"
              ? "bg-gray-900 dark:bg-purple-600 text-white rounded-tr-none"
              : "bg-white dark:bg-slate-800 border border-gray-100 dark:border-white/5 text-gray-800 dark:text-gray-200 rounded-tl-none font-['Inter',_sans-serif]"
              } ${msg.isStreaming ? "border-purple-200 dark:border-purple-500/30 ring-4 ring-purple-50 dark:ring-purple-900/20" : ""}`}
          >
            {msg.role === "ai" ? (
              <div className="prose prose-sm max-w-none prose-slate dark:prose-invert">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {msg.text}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="whitespace-pre-wrap">{msg.text}</div>
            )}

            {msg.isStreaming && (
              <div className="flex gap-1 mt-2">
                <div className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-300 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-300 rounded-full animate-bounce delay-75" />
                <div className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-300 rounded-full animate-bounce delay-150" />
              </div>
            )}
          </div>
        </div>
      ))}
      {messages.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-gray-300 dark:text-gray-600 mt-20 transition-colors">
          <div className="w-16 h-16 bg-gray-50 dark:bg-slate-800/50 rounded-2xl flex items-center justify-center mb-4 border border-gray-100 dark:border-white/5">
            <svg className="w-8 h-8 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="text-sm font-medium">No messages yet. Start a conversation!</p>
        </div>
      )}
    </div>
  );
}
