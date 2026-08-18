import React, { useState, useRef, useEffect } from 'react';

const MockInterview = ({ userProfile, BACKEND_URL, onBack }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isStarted, setIsStarted] = useState(false);
    const [careerTitle, setCareerTitle] = useState(userProfile.goals || '');
    const [experienceLevel, setExperienceLevel] = useState('Entry Level');
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const startInterview = async () => {
        if (!careerTitle) return;
        setIsLoading(true);
        setIsStarted(true);
        try {
            const response = await fetch(`${BACKEND_URL}/mock-interview`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    careerTitle,
                    experienceLevel,
                    history: []
                })
            });
            if (!response.ok) throw new Error("Backend offline");
            const data = await response.json();
            setMessages([{ sender: 'ai', text: data.text }]);
        } catch (error) {
            console.warn("Backend unavailable, using hardcoded mock interview start:", error);
            setMessages([{
                sender: 'ai',
                text: `Welcome to your mock interview for the ${careerTitle} (${experienceLevel}) position! I'll be your technical interviewer today.\n\nTo begin, could you briefly describe your background and any recent projects or relevant coursework you've completed?`
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        const userInputText = input;
        setInput('');
        setIsLoading(true);

        try {
            const historyToSend = [...messages, userMsg];

            const response = await fetch(`${BACKEND_URL}/mock-interview`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    careerTitle,
                    experienceLevel,
                    history: historyToSend
                })
            });
            if (!response.ok) throw new Error("Backend offline");
            const data = await response.json();
            setMessages(prev => [...prev, { sender: 'ai', text: data.text }]);
        } catch (error) {
            console.warn("Backend unavailable, using hardcoded mock interview response:", error);
            setTimeout(() => {
                let aiReply = "Great overview! You explained your experience clearly.";
                const lowerText = userInputText.toLowerCase();

                if (lowerText.includes("react") || lowerText.includes("component") || lowerText.includes("frontend")) {
                    aiReply = "Nice response! Follow-up question: How do you optimize rendering performance in a large application, and when would you use useMemo or useCallback?";
                } else if (lowerText.includes("project") || lowerText.includes("built") || lowerText.includes("experience")) {
                    aiReply = "That sounds like an interesting project. Can you describe a challenging technical bug or bottleneck you encountered during development, and how you resolved it?";
                } else {
                    aiReply = "Thank you for sharing. Next question: How do you approach learning new technologies or adapting when project requirements suddenly change?";
                }

                setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
            }, 1000);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <div className="backdrop-blur-xl bg-white/5 p-6 rounded-2xl shadow-lg border border-white/10 min-h-[600px] flex flex-col">
                <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <span className="text-3xl">🎙️</span> Mock Interview
                    </h2>
                    <button onClick={onBack} className="text-sm text-gray-400 hover:text-white transition-colors">
                        Exit Interview
                    </button>
                </div>

                {!isStarted ? (
                    <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                        <div className="text-center space-y-2">
                            <h3 className="text-xl font-semibold text-white">Ready to practice?</h3>
                            <p className="text-gray-400">Configure your interview session below.</p>
                        </div>

                        <div className="w-full max-w-md space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Target Role</label>
                                <input
                                    type="text"
                                    value={careerTitle}
                                    onChange={(e) => setCareerTitle(e.target.value)}
                                    placeholder="e.g. Frontend Developer"
                                    className="w-full p-3 rounded-lg bg-white/5 border border-white/20 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Experience Level</label>
                                <select
                                    value={experienceLevel}
                                    onChange={(e) => setExperienceLevel(e.target.value)}
                                    className="w-full p-3 rounded-lg bg-white/5 border border-white/20 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all [&>option]:bg-gray-900"
                                >
                                    <option>Entry Level</option>
                                    <option>Mid Level</option>
                                    <option>Senior Level</option>
                                </select>
                            </div>
                            <button
                                onClick={startInterview}
                                disabled={!careerTitle || isLoading}
                                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-white font-bold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Starting...' : 'Start Interview'}
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-4 rounded-2xl ${msg.sender === 'user'
                                            ? 'bg-cyan-600/20 border border-cyan-500/30 text-white rounded-tr-none'
                                            : 'bg-white/10 border border-white/10 text-gray-200 rounded-tl-none'
                                        }`}>
                                        <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none flex gap-2 items-center">
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef} />
                        </div>

                        <form onSubmit={sendMessage} className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your answer..."
                                className="w-full p-4 pr-12 rounded-xl bg-white/5 border border-white/20 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                                disabled={isLoading}
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-cyan-400 hover:text-cyan-300 disabled:opacity-50 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default MockInterview;
