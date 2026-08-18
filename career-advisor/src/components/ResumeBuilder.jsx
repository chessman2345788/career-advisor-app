import React, { useState } from 'react';

const ResumeBuilder = ({ userProfile, setView }) => {
    const getSkillsString = (skills) => {
        if (Array.isArray(skills)) return skills.join(', ');
        if (typeof skills === 'string') return skills;
        return '';
    };

    const [resumeData, setResumeData] = useState({
        name: userProfile?.name || '',
        email: 'student@example.com',
        phone: '+1 234 567 890',
        summary: '',
        skills: getSkillsString(userProfile?.skills) || '',
        experience: '',
        education: ''
    });
    const [template, setTemplate] = useState('modern');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleAutoFill = () => {
        const skillsStr = getSkillsString(userProfile?.skills) || 'React, Node.js, JavaScript, HTML, CSS';
        setResumeData(prev => ({
            ...prev,
            name: userProfile?.name || 'Alex Student',
            skills: skillsStr,
            summary: `Motivated ${skillsStr.split(',')[0] || 'Developer'} with a passion for building scalable web applications. Eager to leverage skills in ${skillsStr || 'technology'} to contribute to innovative projects.`
        }));
    };

    const handleAIGenerate = (field) => {
        setIsGenerating(true);
        setTimeout(() => {
            const aiText = field === 'summary'
                ? "Passionate and detail-oriented Computer Science student with a strong foundation in web development. Proven ability to learn new technologies quickly and apply them to solve real-world problems. Seeking an internship to utilize skills in React and Node.js."
                : "Developed a full-stack web application using MERN stack. Collaborated with a team of 3 to implement real-time features. Optimized database queries reducing load time by 40%.";

            setResumeData(prev => ({ ...prev, [field]: aiText }));
            setIsGenerating(false);
        }, 1000);
    };

    return (
        <div className="animate-fade-in max-w-6xl mx-auto pb-20">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setView('home')}
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        ← Back
                    </button>
                    <div>
                        <h2 className="text-3xl font-bold text-white">AI Resume Builder 📝</h2>
                        <p className="text-gray-400">Create a professional student resume in minutes.</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleAutoFill}
                        className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 rounded-xl font-bold transition-colors flex items-center gap-2"
                    >
                        <span>✨</span> Auto-Fill from Profile
                    </button>
                    <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all">
                        Download PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Editor Column */}
                <div className="space-y-6">
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Personal Details</h3>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={resumeData.name}
                                onChange={(e) => setResumeData({ ...resumeData, name: e.target.value })}
                                className="p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:border-cyan-500 focus:outline-none"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={resumeData.email}
                                onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                                className="p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:border-cyan-500 focus:outline-none"
                            />
                        </div>
                        <input
                            type="text"
                            placeholder="Phone"
                            value={resumeData.phone}
                            onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
                            className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:border-cyan-500 focus:outline-none"
                        />
                    </div>

                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 relative">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-white">Professional Summary</h3>
                            <button
                                onClick={() => handleAIGenerate('summary')}
                                disabled={isGenerating}
                                className="text-xs px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg hover:bg-cyan-500/20 transition-colors flex items-center gap-1"
                            >
                                {isGenerating ? 'Writing...' : '🤖 AI Write'}
                            </button>
                        </div>
                        <textarea
                            rows="4"
                            value={resumeData.summary}
                            onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                            className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:border-cyan-500 focus:outline-none resize-none"
                            placeholder="Briefly describe your career goals and key skills..."
                        />
                    </div>

                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Skills</h3>
                        <textarea
                            rows="3"
                            value={resumeData.skills}
                            onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value })}
                            className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:border-cyan-500 focus:outline-none resize-none"
                            placeholder="List your technical skills..."
                        />
                    </div>

                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-white">Experience / Projects</h3>
                            <button
                                onClick={() => handleAIGenerate('experience')}
                                disabled={isGenerating}
                                className="text-xs px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg hover:bg-cyan-500/20 transition-colors flex items-center gap-1"
                            >
                                {isGenerating ? 'Enhancing...' : '🤖 AI Enhance'}
                            </button>
                        </div>
                        <textarea
                            rows="5"
                            value={resumeData.experience}
                            onChange={(e) => setResumeData({ ...resumeData, experience: e.target.value })}
                            className="w-full p-3 rounded-xl bg-black/20 border border-white/10 text-white focus:border-cyan-500 focus:outline-none resize-none"
                            placeholder="Describe your internships or key projects..."
                        />
                    </div>
                </div>

                {/* Preview Column */}
                <div className="space-y-6">
                    <div className="flex justify-center gap-4 mb-4">
                        {['modern', 'professional', 'creative'].map(t => (
                            <button
                                key={t}
                                onClick={() => setTemplate(t)}
                                className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-colors ${template === t ? 'bg-white text-black' : 'bg-white/10 text-gray-400 hover:bg-white/20'
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* Resume Preview Paper */}
                    <div className={`
                        aspect-[1/1.414] bg-white text-black p-8 rounded shadow-2xl overflow-hidden text-sm
                        ${template === 'modern' ? 'font-sans' : template === 'professional' ? 'font-serif' : 'font-mono'}
                    `}>
                        {/* Header */}
                        <div className={`mb-6 ${template === 'modern' ? 'text-center' : 'border-b-2 border-gray-800 pb-4'}`}>
                            <h1 className="text-3xl font-bold uppercase tracking-wider mb-2">{resumeData.name || 'Your Name'}</h1>
                            <div className="text-gray-600 flex gap-3 justify-center text-xs">
                                <span>{resumeData.email}</span>
                                <span>•</span>
                                <span>{resumeData.phone}</span>
                            </div>
                        </div>

                        {/* Summary */}
                        {resumeData.summary && (
                            <div className="mb-6">
                                <h2 className="font-bold uppercase text-xs text-gray-500 mb-2 border-b border-gray-200 pb-1">Summary</h2>
                                <p className="text-gray-800 leading-relaxed">{resumeData.summary}</p>
                            </div>
                        )}

                        {/* Skills */}
                        {resumeData.skills && (
                            <div className="mb-6">
                                <h2 className="font-bold uppercase text-xs text-gray-500 mb-2 border-b border-gray-200 pb-1">Technical Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {resumeData.skills.split(',').map((skill, i) => (
                                        <span key={i} className="bg-gray-100 px-2 py-1 rounded text-xs font-medium text-gray-700">
                                            {skill.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Experience */}
                        {resumeData.experience && (
                            <div className="mb-6">
                                <h2 className="font-bold uppercase text-xs text-gray-500 mb-2 border-b border-gray-200 pb-1">Experience & Projects</h2>
                                <p className="text-gray-800 whitespace-pre-line">{resumeData.experience}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
