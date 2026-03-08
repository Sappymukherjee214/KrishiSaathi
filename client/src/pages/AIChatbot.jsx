import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { askAI } from '../api';

const AIChatbot = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Namaste! I am KrishiSaathi Expert. How can I help you with your crops today?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await askAI(input);
            setMessages(prev => [...prev, { role: 'assistant', content: response.data.advice }]);
        } catch (error) {
            console.error("AI Chat Error:", error);
            const errorMsg = error.response?.data?.error || error.message || "Unknown Connection Error";
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `I'm sorry, I'm having trouble connecting to the brain (Internal Error: ${errorMsg}). Please check your API key in server/.env and ensure the backend is running.`
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-200px)] animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-meadow p-2 rounded-xl">
                    <Bot className="text-white" size={24} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        AI Crop Expert
                        <span className="bg-harvest/20 text-harvest text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">Beta</span>
                    </h1>
                    <p className="text-gray-500 text-sm">Real-time assistance for all your farming queries.</p>
                </div>
            </div>

            <div className="flex-grow card flex flex-col overflow-hidden">
                {/* Chat window */}
                <div className="flex-grow overflow-y-auto p-4 space-y-4">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'assistant' ? 'justify-start' : 'justify-end'}`}>
                            <div className={`max-w-[80%] flex items-start gap-3 ${msg.role === 'assistant' ? 'flex-row' : 'flex-row-reverse'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'assistant' ? 'bg-meadow' : 'bg-earth'}`}>
                                    {msg.role === 'assistant' ? <Bot size={16} className="text-white" /> : <User size={16} className="text-white" />}
                                </div>
                                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'assistant'
                                    ? 'bg-gray-100 text-gray-800 rounded-tl-none'
                                    : 'bg-meadow text-white rounded-tr-none'
                                    }`}>
                                    {msg.content}
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-meadow flex items-center justify-center">
                                    <Loader2 size={16} className="text-white animate-spin" />
                                </div>
                                <div className="bg-gray-100 p-3 rounded-2xl rounded-tl-none italic text-gray-400 text-sm">
                                    Consulting agricultural databases...
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={scrollRef} />
                </div>

                {/* Info Banner */}
                <div className="bg-yellow-50 px-4 py-2 border-y border-yellow-100 flex items-center gap-2 text-[10px] text-yellow-800">
                    <AlertCircle size={12} />
                    AI advice should be verified with local agriculture officers for critical decisions.
                </div>

                {/* Input area */}
                <div className="p-4 border-t border-gray-100 flex gap-2">
                    <input
                        type="text"
                        className="flex-grow bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-meadow/20 text-sm transition-all"
                        placeholder="Ask: 'Which crop should I grow in sandy soil with high nitrogen?'"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading}
                        className="bg-meadow text-white p-3 rounded-xl hover:bg-forest transition-colors disabled:opacity-50"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>

            {/* Quick Hints */}
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
                {["Best season for Wheat?", "Organic fertilizers help?", "Signs of pests in Paddy?"].map((hint, i) => (
                    <button
                        key={i}
                        onClick={() => setInput(hint)}
                        className="text-[10px] bg-white border border-gray-200 px-3 py-1.5 rounded-full hover:border-earth hover:text-earth transition-all shadow-sm"
                    >
                        {hint}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default AIChatbot;
