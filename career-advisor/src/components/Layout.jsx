import React, { useState } from 'react';

const Layout = ({ children, currentView, setView, t }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const navItems = [
        { id: 'roadmap', icon: '🗺️', label: t.roadmap },
        { id: 'skillgap', icon: '📊', label: t.skillGap },
        { id: 'skillDemand', icon: '🔥', label: 'Skill Demand Heatmap' },
        { id: 'projectBuilder', icon: '🛠️', label: 'Project Builder' },
        { id: 'resumeBuilder', icon: '📝', label: 'Resume Builder' },
        { id: 'insights', icon: '📈', label: t.insights },
        { id: 'mockInterview', icon: '🎙️', label: 'Mock Interview' },
        { id: 'resumeOptimizer', icon: '📄', label: 'Resume Optimizer' },
        { id: 'resumeAnalyzer', icon: '🔍', label: 'Resume Analyzer' },
        { id: 'chat', icon: '💬', label: t.chat },
        { id: 'profile', icon: '👤', label: t.profile },
    ];

    return (
        <div className="flex h-screen overflow-hidden font-sans" style={{ background: '#F9FAFB', color: '#0F172A' }}>
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-20 md:hidden backdrop-blur-sm"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed md:relative z-30 w-64 h-full bg-white border-r border-slate-200 flex flex-col transition-transform duration-300
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                    <h1 className="text-xl font-bold" style={{ color: '#0891B2' }}>
                        {t.appName}
                    </h1>
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-slate-600">
                        ✕
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setView(item.id);
                                setIsSidebarOpen(false);
                            }}
                            className={`
                                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                                ${currentView === item.id
                                    ? 'bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-sm'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                            `}
                        >
                            <span className="text-xl group-hover:scale-110 transition-transform">{item.icon}</span>
                            <span className="font-medium">{item.label}</span>
                            {currentView === item.id && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: '#0891B2' }} />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-200">
                    <button
                        onClick={() => setView('home')}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors text-sm"
                    >
                        <span>🏠</span> {t.backToHome}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Mobile Header */}
                <header className="md:hidden h-16 border-b border-slate-200 flex items-center px-4 justify-between bg-white">
                    <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600 p-2">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                    <span className="font-bold text-lg text-slate-900">{navItems.find(i => i.id === currentView)?.label || t.appName}</span>
                    <div className="w-8" /> {/* Spacer */}
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 relative" style={{ background: '#F9FAFB' }}>
                    {/* Background Gradients */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[100px]" style={{ background: 'rgba(8,145,178,0.06)' }}></div>
                        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[100px]" style={{ background: 'rgba(249,115,22,0.04)' }}></div>
                    </div>

                    <div className="relative z-10 max-w-6xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Layout;
