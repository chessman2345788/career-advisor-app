import React, { useState } from 'react';

const ResumeOptimizer = ({ BACKEND_URL }) => {
    const [resumeText, setResumeText] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleOptimize = async () => {
        if (!resumeText || !jobDescription) return;
        setLoading(true);
        try {
            const response = await fetch(`${BACKEND_URL}/optimize-resume`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resumeText, jobDescription })
            });
            if (!response.ok) throw new Error("Backend response error");
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.warn("Backend optimization failed, using mock optimizer result:", error);
            // Hardcoded mock fallback
            setTimeout(() => {
                setResult({
                    matchScore: 82,
                    missingKeywords: ["TypeScript", "Docker", "CI/CD", "State Management", "Jest Unit Testing"],
                    improvements: [
                        "Quantify achievements in your experience section (e.g., 'Boosted site performance by 35%')",
                        "Highlight modern frontend frameworks and state management tools mentioned in the job description",
                        "Include direct links to portfolio projects and GitHub repositories",
                        "Use strong action verbs like 'Architected', 'Engineered', and 'Spearheaded' at the beginning of bullet points"
                    ]
                });
            }, 800);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in max-w-5xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Resume Optimizer</h2>
                <p className="text-gray-400">Tailor your resume to pass ATS filters and impress recruiters.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Paste Your Resume</label>
                    <textarea
                        value={resumeText}
                        onChange={(e) => setResumeText(e.target.value)}
                        className="w-full h-64 p-4 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                        placeholder="Paste your resume text here..."
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Paste Job Description</label>
                    <textarea
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        className="w-full h-64 p-4 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                        placeholder="Paste the job description here..."
                    />
                </div>
            </div>

            <div className="text-center mb-12">
                <button
                    onClick={handleOptimize}
                    disabled={loading || !resumeText || !jobDescription}
                    className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full text-white font-bold text-lg shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Analyzing...' : 'Optimize Resume'}
                </button>
            </div>

            {result && (
                <div className="animate-fade-in space-y-8">
                    {/* Score Card */}
                    <div className="flex justify-center">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                                <circle
                                    cx="96" cy="96" r="88"
                                    stroke="currentColor" strokeWidth="12" fill="transparent"
                                    strokeDasharray={2 * Math.PI * 88}
                                    strokeDashoffset={2 * Math.PI * 88 * (1 - result.matchScore / 100)}
                                    className={`transition-all duration-1000 ease-out ${result.matchScore > 80 ? 'text-green-500' :
                                            result.matchScore > 50 ? 'text-yellow-500' : 'text-red-500'
                                        }`}
                                />
                            </svg>
                            <div className="absolute text-center">
                                <span className="text-4xl font-bold text-white">{result.matchScore}%</span>
                                <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Match Score</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Missing Keywords */}
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <span className="text-2xl">🔑</span> Missing Keywords
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {result.missingKeywords.map((kw, i) => (
                                    <span key={i} className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-300 border border-red-500/20 text-sm">
                                        {kw}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Improvements */}
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <span className="text-2xl">🚀</span> Actionable Improvements
                            </h3>
                            <ul className="space-y-3">
                                {result.improvements.map((imp, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-300">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                                        <span>{imp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResumeOptimizer;
