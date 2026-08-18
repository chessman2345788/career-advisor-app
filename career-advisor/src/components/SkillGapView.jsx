import React from 'react';

const SkillGapView = ({
    skillGapResult,
    userProfile,
    desiredCareer,
    setDesiredCareer,
    handleSkillGapAnalysis,
    onGenerateRoadmap,
    t
}) => {
    const careers = [
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "Data Scientist",
        "Machine Learning Engineer",
        "DevOps Engineer",
        "Product Manager"
    ];

    return (
        <div className="animate-fade-in max-w-6xl mx-auto pb-20">
            {/* Header */}
            <div className="text-center mb-12 relative">
                <button
                    onClick={() => setView('home')}
                    className="absolute left-0 top-0 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                    <span>←</span> Back
                </button>
                <h2 className="text-4xl font-bold text-white mb-4">{t.skillGapTitle}</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Compare your current skills against industry standards to find exactly what you're missing.
                </p>
            </div>

            {/* Input Section */}
            <div className="max-w-xl mx-auto mb-12 backdrop-blur-xl bg-white/5 p-8 rounded-3xl border border-white/10 shadow-2xl">
                <label className="block text-cyan-300 font-bold mb-2 text-lg">{t.desiredCareer}</label>
                <div className="relative">
                    <select
                        value={desiredCareer}
                        onChange={(e) => setDesiredCareer(e.target.value)}
                        className="w-full p-4 rounded-xl bg-black/40 border border-white/20 text-white appearance-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-lg"
                    >
                        <option value="">Select a Career Path...</option>
                        {careers.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-cyan-500">▼</div>
                </div>

                <button
                    onClick={handleSkillGapAnalysis}
                    disabled={!desiredCareer}
                    className="w-full mt-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-bold text-lg shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                >
                    {t.findSkillGap}
                </button>
            </div>

            {/* Results Section */}
            {skillGapResult && (
                <div className="animate-slide-up">
                    {/* Score Card */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="md:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-cyan-500/5"></div>
                            <div className="relative w-32 h-32 mb-4">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-700" />
                                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-cyan-400 transition-all duration-1000 ease-out" strokeDasharray={377} strokeDashoffset={377 - (377 * skillGapResult.gapScore) / 100} />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white">
                                    {skillGapResult.gapScore}%
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-white">Match Score</h3>
                            <p className="text-gray-400 text-sm">Based on industry standards</p>
                        </div>

                        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Matched Skills */}
                            <div className="bg-green-500/5 p-6 rounded-3xl border border-green-500/20">
                                <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                                    <span>✅</span> {t.yourSkills}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {skillGapResult.matched.length > 0 ? (
                                        skillGapResult.matched.map((skill, i) => (
                                            <span key={i} className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-sm">
                                                {skill.name}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="text-gray-500 text-sm">No matching skills found yet.</p>
                                    )}
                                </div>
                            </div>

                            {/* Missing Skills */}
                            <div className="bg-red-500/5 p-6 rounded-3xl border border-red-500/20">
                                <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                                    <span>⚠️</span> {t.missingSkills}
                                </h3>
                                <div className="space-y-3">
                                    {skillGapResult.missing.map((skill, i) => (
                                        <div key={i} className="flex justify-between items-center p-2 rounded-lg bg-red-500/5 border border-red-500/10">
                                            <span className="text-white font-medium">{skill.name}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded uppercase font-bold ${skill.priority === 'High' ? 'bg-red-500 text-white' :
                                                skill.priority === 'Medium' ? 'bg-yellow-500 text-black' :
                                                    'bg-blue-500 text-white'
                                                }`}>
                                                {skill.priority}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="text-center">
                        <button
                            onClick={onGenerateRoadmap}
                            className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center gap-2 mx-auto"
                        >
                            <span>🗺️</span> Generate Personalized Roadmap
                        </button>
                        <p className="text-gray-400 text-sm mt-3">
                            Create a custom learning plan for your {skillGapResult.missing.length} missing skills.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SkillGapView;
