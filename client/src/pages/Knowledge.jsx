import Navbar from "../components/Navbar";
import KnowledgeForm from "../components/KnowledgeForm";

export default function Knowledge() {
    return (
        <div className="min-h-screen bg-[#f8f9fa] dark:bg-slate-950 font-['Inter',_sans-serif] relative overflow-hidden transition-colors duration-300">
            {/* Background Decor */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/40 dark:bg-purple-900/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 dark:bg-blue-900/20 rounded-full blur-[100px]" />
            </div>

            <Navbar />
            <main className="max-w-4xl mx-auto p-4 md:p-8 relative z-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Knowledge Base</h1>
                    <p className="text-gray-500 dark:text-gray-400">
                        Teach your AI about you. Add preferences, facts, and memories here.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 p-6 transition-colors duration-300">
                    <KnowledgeForm />
                </div>
            </main>
        </div>
    );
}
