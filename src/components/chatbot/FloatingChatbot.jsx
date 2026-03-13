import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, FileText, Download, Sparkles, Activity, AlertTriangle, Lightbulb } from "lucide-react";
import { getAIResponse, analyzeRecord } from "../../services/aiService";
import { cn } from "../../lib/utils";

const TypingIndicator = () => (
    <div className="flex space-x-1.5 p-4 bg-slate-100 rounded-2xl rounded-tl-none w-16 mb-4">
        <motion.div className="w-2 h-2 bg-slate-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
        <motion.div className="w-2 h-2 bg-slate-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
        <motion.div className="w-2 h-2 bg-slate-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
    </div>
);

// Simple renderer for bold and line breaks
const renderMessage = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
        const parts = line.split(/(\*\*.*?\*\*)/g);
        return (
            <span key={i}>
                {parts.map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={j} className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>;
                    }
                    return part;
                })}
                {i !== text.split('\n').length - 1 && <br />}
            </span>
        );
    });
};

export function FloatingChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi Rahul! I'm your digital health assistant. How can I help you today?", type: "text", isBot: true, time: new Date() },
        // {
        //     id: 2,
        //     type: "suggestions",
        //     options: ["Medical History", "Last 2 Months History", "Prescriptions", "Lab Reports"],
        //     isBot: true,
        //     time: new Date()
        // }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async (textOverride = null) => {
        const textToSend = typeof textOverride === 'string' ? textOverride : input;
        if (!textToSend.trim()) return;

        const userMsg = { id: Date.now(), text: textToSend, type: "text", isBot: false, time: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        try {
            // Prepare history format for the backend
            const history = messages.filter(m => m.type === "text" && m.text).map(m => ({
                role: m.isBot ? 'assistant' : 'user',
                content: m.text
            }));

            const response = await getAIResponse(textToSend, history);
            setMessages(prev => [...prev, {
                id: Date.now(),
                text: response.text,
                type: response.type || "text",
                data: response.data || null,
                isBot: true,
                time: new Date()
            }]);
        } catch (error) {
            setMessages(prev => [...prev, {
                id: Date.now(),
                text: "Sorry, I am having trouble connecting right now.",
                type: "text",
                isBot: true,
                time: new Date()
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleAnalyzeRecord = async (record) => {
        const analyzeRequest = `Analyze my ${record.title} from ${record.date}`;

        // Add the user request manually
        const userMsg = { id: Date.now(), text: analyzeRequest, type: "text", isBot: false, time: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        try {
            const response = await analyzeRecord(record);

            setMessages(prev => [...prev, {
                id: Date.now(),
                text: response.text,
                type: response.type || "text",
                data: response.data || null,
                isBot: true,
                time: new Date()
            }]);
        } catch (err) {
            setMessages(prev => [...prev, {
                id: Date.now(),
                text: "Sorry, analysis failed. Please try again.",
                type: "text",
                isBot: true,
                time: new Date()
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Render Sub-components for specialized types
    const renderRecordCard = (record) => (
        <div key={record.id} className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm mt-3 w-full">
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                        <FileText size={16} />
                    </div>
                    <div>
                        <h4 className="font-semibold text-sm text-slate-800 leading-tight">{record.title}</h4>
                        <p className="text-xs text-slate-500">{record.date}</p>
                    </div>
                </div>
                <span className="text-[10px] font-medium px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                    {record.status}
                </span>
            </div>

            <div className="text-xs text-slate-600 mb-3 ml-8 border-l-2 border-slate-100 pl-3 py-1">
                <p><span className="font-medium text-slate-700">Doctor/Lab:</span> {record.doctor}</p>
            </div>

            <div className="flex space-x-2 mt-2">
                <button className="flex-1 flex items-center justify-center space-x-1.5 py-1.5 px-3 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                    <Download size={14} />
                    <span>Download</span>
                </button>
                <button
                    onClick={() => handleAnalyzeRecord(record)}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-1.5 px-3 bg-gradient-to-r from-blue-600 to-primary-500 text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity"
                >
                    <Sparkles size={14} />
                    <span>Analyze</span>
                </button>
            </div>
        </div>
    );

    const renderAnalysisCard = (data) => (
        <div className="bg-white border border-blue-100 rounded-xl p-4 shadow-sm mt-3 w-full space-y-4">
            <div className="pb-3 border-b border-slate-100 text-sm">
                <p className="text-slate-700 leading-relaxed font-medium">"{data.health_summary}"</p>
            </div>

            {data.patterns_identified && data.patterns_identified.length > 0 && (
                <div>
                    <h5 className="flex items-center text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        <Activity size={14} className="mr-1.5 text-blue-500" /> Patterns
                    </h5>
                    <ul className="text-sm text-slate-600 space-y-1 ml-5 list-disc marker:text-blue-400">
                        {data.patterns_identified.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                </div>
            )}

            {data.risk_indicators && data.risk_indicators.length > 0 && (
                <div>
                    <h5 className="flex items-center text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        <AlertTriangle size={14} className="mr-1.5 text-amber-500" /> Risks
                    </h5>
                    <ul className="text-sm text-slate-600 space-y-1 ml-5 list-disc marker:text-amber-400">
                        {data.risk_indicators.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                </div>
            )}

            {data.lifestyle_analysis && (
                <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-700">
                    <span className="font-semibold block mb-1">Lifestyle Analysis:</span>
                    {data.lifestyle_analysis}
                </div>
            )}

            {data.preventive_suggestions && data.preventive_suggestions.length > 0 && (
                <div>
                    <h5 className="flex items-center text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        <Lightbulb size={14} className="mr-1.5 text-green-500" /> Suggestions
                    </h5>
                    <div className="space-y-2">
                        {data.preventive_suggestions.map((s, i) => (
                            <div key={i} className="bg-green-50/50 p-2.5 rounded-lg border border-green-100/50">
                                <span className="block font-medium text-green-800 text-sm">{s.title}</span>
                                <span className="text-xs text-green-700 mt-0.5 block">{s.description}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <p className="text-[10px] text-slate-400 text-center italic pt-2 border-t border-slate-100">
                This AI-generated insight is not a medical diagnosis. Please consult your doctor.
            </p>
        </div>
    );

    return (
        <>
            {/* Floating Button */}
            <motion.button
                className="absolute bottom-[85px] right-[18px] w-[60px] h-[60px] bg-[#2563EB] text-white rounded-full shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] flex items-center justify-center z-[9999] hover:scale-105 active:scale-95 transition-transform"
                onClick={() => setIsOpen(true)}
                initial={{ scale: 0 }}
                animate={{ scale: isOpen ? 0 : 1 }}
                whileHover={{ scale: 1.05 }}
            >
                <div className="absolute inset-0 rounded-full bg-[#2563EB] blur-[2px] opacity-20" />
                <MessageSquare size={28} className="relative z-10" />
            </motion.button>

            {/* Slide-in Panel */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm z-40"
                        />

                        {/* Chat Container */}
                        <motion.div
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: "100%", opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="absolute bottom-0 right-0 md:bottom-24 md:right-6 w-full md:w-[400px] h-[85vh] md:h-[600px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-50 flex flex-col rounded-t-[20px] md:rounded-[20px] overflow-hidden"
                        >
                            {/* Header */}
                            <div className="bg-primary px-4 py-4 flex items-center justify-between text-white shadow-sm z-10">
                                <div className="flex items-center space-x-3">
                                    <div className="bg-white/20 p-2 rounded-full">
                                        <Bot size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">AI Health Assistant</h3>
                                        <p className="text-xs text-primary-100 flex items-center">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5"></span> Online
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Chat Area */}
                            <div
                                ref={scrollRef}
                                className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4"
                            >
                                {messages.map((msg) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={msg.id}
                                        className={cn(
                                            "flex w-full",
                                            msg.isBot ? "justify-start" : "justify-end"
                                        )}
                                    >
                                        <div className={cn(
                                            "flex w-full space-x-2",
                                            msg.isBot ? "flex-row max-w-[95%]" : "flex-row-reverse space-x-reverse max-w-[85%]"
                                        )}>
                                            {/* Avatar */}
                                            <div className={cn(
                                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-auto",
                                                msg.isBot ? "bg-primary-100 text-primary" : "bg-slate-200 text-slate-600"
                                            )}>
                                                {msg.isBot ? <Bot size={16} /> : <User size={16} />}
                                            </div>

                                            {/* Bubble logic based on type */}
                                            {msg.type === "suggestions" ? (
                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {msg.options.map((opt, i) => (
                                                        <button
                                                            key={i}
                                                            onClick={() => handleSend(opt)}
                                                            className="text-xs font-medium px-3 py-1.5 bg-white border border-primary-200 text-primary rounded-full hover:bg-primary-50 transition-colors shadow-sm"
                                                        >
                                                            {opt}
                                                        </button>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className={cn(
                                                    "px-4 py-3 pb-6 relative text-sm shadow-sm",
                                                    msg.isBot
                                                        ? "bg-slate-100 text-slate-700 rounded-2xl rounded-bl-sm w-full"
                                                        : "bg-primary text-white rounded-2xl rounded-br-sm inline-block"
                                                )}>

                                                    {/* Text Content */}
                                                    {msg.text && renderMessage(msg.text)}

                                                    {/* Records List Rendering */}
                                                    {msg.type === "records_list" && msg.data && msg.data.length > 0 && (
                                                        <div className="space-y-1 w-full flex flex-col items-center">
                                                            {msg.data.slice(0, 3).map(renderRecordCard)}
                                                            {msg.data.length > 3 && (
                                                                <p className="text-xs text-slate-500 mt-2 italic">+ {msg.data.length - 3} more records found.</p>
                                                            )}
                                                        </div>
                                                    )}

                                                    {/* Analysis JSON Rendering */}
                                                    {msg.type === "analysis_result" && msg.data && (
                                                        renderAnalysisCard(msg.data)
                                                    )}

                                                    <span className={cn(
                                                        "absolute bottom-1.5 text-[10px] opacity-70",
                                                        msg.isBot ? "right-3" : "left-3"
                                                    )}>
                                                        {formatTime(msg.time)}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                                {isTyping && (
                                    <div className="flex w-full justify-start">
                                        <div className="flex max-w-[85%] space-x-2">
                                            <div className="w-8 h-8 rounded-full bg-primary-100 text-primary flex items-center justify-center shrink-0 mt-auto">
                                                <Bot size={16} />
                                            </div>
                                            <TypingIndicator />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Input Area */}
                            <div className="p-4 bg-white border-t border-slate-100 mt-auto">
                                <form
                                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                                    className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-full p-1 pr-1.5"
                                >
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Ask about your health records..."
                                        className="flex-1 bg-transparent px-4 py-2 text-sm focus:outline-none text-slate-700 placeholder:text-slate-400"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim() || isTyping}
                                        className="p-2.5 bg-primary text-white rounded-full hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <Send size={18} className="translate-x-0.5" />
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
