import { FloatingChatbot } from "../chatbot/FloatingChatbot";

export function MobileLayout({ children }) {
    return (
        <div className="flex justify-center min-h-screen bg-slate-100">
            {/* Mobile container constraint for desktop viewing */}
            <div className="w-full max-w-md bg-slate-50 min-h-screen relative shadow-2xl flex flex-col overflow-hidden">
                <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide relative z-0">
                    {children}
                </main>
                <div className="z-50">
                    <FloatingChatbot />
                </div>
            </div>
        </div>
    );
}
