import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CheckCircle, Circle, Clock, BookOpen, Code, Target, TrendingUp } from 'lucide-react';

const RoadmapView = ({ roadmapData, setView }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [expandedWeek, setExpandedWeek] = useState(null);
    const [completedTasks, setCompletedTasks] = useState({});

    useEffect(() => {
        const saved = localStorage.getItem('roadmap-progress');
        if (saved) {
            setCompletedTasks(JSON.parse(saved));
        }
    }, []);

    const toggleTask = (weekIndex, taskIndex) => {
        const key = `${weekIndex}-${taskIndex}`;
        const newCompleted = {
            ...completedTasks,
            [key]: !completedTasks[key]
        };
        setCompletedTasks(newCompleted);
        localStorage.setItem('roadmap-progress', JSON.stringify(newCompleted));
    };

    const calculateProgress = () => {
        const total = roadmapData.stats.totalTasks;
        const completed = Object.values(completedTasks).filter(Boolean).length;
        return total > 0 ? Math.round((completed / total) * 100) : 0;
    };

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            {roadmapData.careerGoal} Roadmap
                        </h1>
                        <p className="text-gray-400">
                            {roadmapData.careerStage} • {roadmapData.timeline.totalWeeks} weeks • {roadmapData.dailyTime}h/day
                        </p>
                    </div>
                    <button
                        onClick={() => setView('roadmap')}
                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                        ← New Roadmap
                    </button>
                </div>

                {/* Progress Ring */}
                <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">Overall Progress</h3>
                            <p className="text-gray-400">Keep going! You're doing great 🎉</p>
                        </div>
                        <div className="relative w-24 h-24">
                            <svg className="transform -rotate-90 w-24 h-24">
                                <circle cx="48" cy="48" r="40" stroke="#374151" strokeWidth="8" fill="none" />
                                <circle
                                    cx="48"
                                    cy="48"
                                    r="40"
                                    stroke="#22d3ee"
                                    strokeWidth="8"
                                    fill="none"
                                    strokeDasharray={`${2 * Math.PI * 40}`}
                                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - calculateProgress() / 100)}`}
                                    className="transition-all duration-500"
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xl font-bold text-white">{calculateProgress()}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {['overview', 'skills', 'timeline', 'projects'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 rounded-xl font-bold capitalize whitespace-nowrap transition-all ${activeTab === tab
                                    ? 'bg-cyan-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                        <motion.div
                            key="overview"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Skill Radar */}
                                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                        <Target className="w-5 h-5 text-cyan-400" />
                                        Skill Profile
                                    </h3>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <RadarChart data={roadmapData.skillCategories}>
                                            <PolarGrid stroke="#374151" />
                                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                                            <PolarRadiusAxis domain={[0, 100]} tick={false} />
                                            <Radar dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.5} />
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </div>

                                {/* Time Distribution */}
                                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                        <Clock className="w-5 h-5 text-purple-400" />
                                        Learning Time Distribution
                                    </h3>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <PieChart>
                                            <Pie
                                                data={roadmapData.timeDistribution}
                                                cx="50%"
                                                cy="50%"
                                                labelLine={false}
                                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                                outerRadius={80}
                                                dataKey="value"
                                            >
                                                {roadmapData.timeDistribution.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Daily Plan */}
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                    <BookOpen className="w-5 h-5 text-green-400" />
                                    Your Daily Learning Plan ({roadmapData.dailyTime}h/day)
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {roadmapData.dailyPlan.breakdown.map((item, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-black/20 border border-white/10">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-gray-400 text-sm">{item.activity}</span>
                                                <span className="font-bold text-white">{item.hours}h</span>
                                            </div>
                                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all"
                                                    style={{
                                                        width: `${(item.hours / roadmapData.dailyTime) * 100}%`,
                                                        backgroundColor: item.color
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'skills' && (
                        <motion.div
                            key="skills"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-6"
                        >
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                                    Skill Gap Analysis
                                </h3>

                                {/* Current Skills */}
                                <div className="mb-6 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                                    <h4 className="text-cyan-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-3 h-3 bg-cyan-500 rounded-full"></span>
                                        ✅ Skills You Have ({roadmapData.skillGap.current?.length || 0})
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {roadmapData.skillGap.current && roadmapData.skillGap.current.length > 0 ? (
                                            roadmapData.skillGap.current.map((skill, i) => (
                                                <span key={i} className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-sm font-medium">
                                                    {skill.name}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-gray-400 text-sm">You're starting fresh! Focus on high-priority skills first.</p>
                                        )}
                                    </div>
                                </div>

                                {/* High Priority */}
                                <div className="mb-6">
                                    <h4 className="text-red-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                        🔥 High Priority - Learn First ({roadmapData.skillGap.highPriority?.length || 0})
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {roadmapData.skillGap.highPriority && roadmapData.skillGap.highPriority.length > 0 ? (
                                            roadmapData.skillGap.highPriority.map((skill, i) => (
                                                <span key={i} className="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-sm font-medium">
                                                    {skill.name}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-gray-400 text-sm">Great! You have all high-priority skills.</p>
                                        )}
                                    </div>
                                </div>

                                {/* Medium Priority */}
                                <div className="mb-6">
                                    <h4 className="text-yellow-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                                        ⚡ Medium Priority - Learn Next ({roadmapData.skillGap.mediumPriority?.length || 0})
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {roadmapData.skillGap.mediumPriority && roadmapData.skillGap.mediumPriority.length > 0 ? (
                                            roadmapData.skillGap.mediumPriority.map((skill, i) => (
                                                <span key={i} className="px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 text-sm font-medium">
                                                    {skill.name}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-gray-400 text-sm">All medium-priority skills covered!</p>
                                        )}
                                    </div>
                                </div>

                                {/* Low Priority */}
                                <div>
                                    <h4 className="text-green-400 font-bold mb-3 flex items-center gap-2">
                                        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                                        💡 Low Priority - Nice to Have ({roadmapData.skillGap.lowPriority?.length || 0})
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {roadmapData.skillGap.lowPriority && roadmapData.skillGap.lowPriority.length > 0 ? (
                                            roadmapData.skillGap.lowPriority.map((skill, i) => (
                                                <span key={i} className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-sm font-medium">
                                                    {skill.name}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-gray-400 text-sm">You're all set with the essentials!</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'timeline' && (
                        <motion.div
                            key="timeline"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-4"
                        >
                            {roadmapData.timeline.weeklyPlan.map((week, weekIndex) => (
                                <div key={weekIndex} className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                                    <button
                                        onClick={() => setExpandedWeek(expandedWeek === weekIndex ? null : weekIndex)}
                                        className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                                                {weekIndex + 1}
                                            </div>
                                            <div className="text-left">
                                                <h3 className="text-white font-bold">{week.title}</h3>
                                                <p className="text-gray-400 text-sm">{week.week}</p>
                                            </div>
                                        </div>
                                        <span className="text-gray-400">{expandedWeek === weekIndex ? '▼' : '▶'}</span>
                                    </button>

                                    <AnimatePresence>
                                        {expandedWeek === weekIndex && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="border-t border-white/10"
                                            >
                                                <div className="p-6 space-y-6">
                                                    {/* Concepts */}
                                                    <div>
                                                        <h4 className="text-cyan-400 font-bold mb-3">📚 Concepts to Learn</h4>
                                                        <ul className="space-y-2">
                                                            {week.concepts?.map((concept, i) => (
                                                                <li key={i} className="text-gray-300 flex items-center gap-2">
                                                                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                                                                    {concept}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    {/* Tasks */}
                                                    <div>
                                                        <h4 className="text-purple-400 font-bold mb-3">✅ Tasks</h4>
                                                        <div className="space-y-2">
                                                            {week.tasks?.map((task, taskIndex) => {
                                                                const taskKey = `${weekIndex}-${taskIndex}`;
                                                                const isCompleted = completedTasks[taskKey];
                                                                return (
                                                                    <button
                                                                        key={taskIndex}
                                                                        onClick={() => toggleTask(weekIndex, taskIndex)}
                                                                        className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left"
                                                                    >
                                                                        {isCompleted ? (
                                                                            <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                                                                        ) : (
                                                                            <Circle className="w-5 h-5 text-gray-500 shrink-0" />
                                                                        )}
                                                                        <span className={`${isCompleted ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                                                                            {task}
                                                                        </span>
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>

                                                    {/* Projects */}
                                                    {week.projects && week.projects.length > 0 && (
                                                        <div>
                                                            <h4 className="text-green-400 font-bold mb-3">🚀 Projects</h4>
                                                            <div className="space-y-3">
                                                                {week.projects.map((project, i) => (
                                                                    <div key={i} className="p-4 rounded-lg bg-black/20 border border-white/10">
                                                                        <div className="flex items-center justify-between mb-2">
                                                                            <h5 className="text-white font-bold">{project.title}</h5>
                                                                            <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-300">
                                                                                {project.level}
                                                                            </span>
                                                                        </div>
                                                                        <p className="text-gray-400 text-sm mb-2">{project.desc}</p>
                                                                        <p className="text-gray-500 text-xs">⏱ ~{project.hours} hours</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'projects' && (
                        <motion.div
                            key="projects"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-6"
                        >
                            {['beginner', 'intermediate', 'advanced'].map(level => (
                                <div key={level} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                    <h3 className="text-white font-bold mb-4 capitalize flex items-center gap-2">
                                        <Code className="w-5 h-5" />
                                        {level} Projects
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {roadmapData.projects[level]?.map((project, i) => (
                                            <div key={i} className="p-4 rounded-xl bg-black/20 border border-white/10 hover:border-cyan-500/30 transition-colors">
                                                <h4 className="text-white font-bold mb-2">{project.title}</h4>
                                                <p className="text-gray-400 text-sm mb-3">{project.desc}</p>
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-gray-500">⏱ {project.hours}h</span>
                                                    <div className="flex gap-1">
                                                        {project.skills?.slice(0, 3).map((skill, j) => (
                                                            <span key={j} className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300">
                                                                {skill}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default RoadmapView;
