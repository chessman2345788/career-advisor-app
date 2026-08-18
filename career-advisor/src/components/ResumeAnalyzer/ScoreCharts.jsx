import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const ScoreCharts = ({ resumeScore, atsScore }) => {
    const resumeData = [
        { name: 'Score', value: resumeScore },
        { name: 'Remaining', value: 100 - resumeScore }
    ];

    const atsData = [
        { name: 'Score', value: atsScore },
        { name: 'Remaining', value: 100 - atsScore }
    ];

    const COLORS = ['#22d3ee', '#374151']; // Cyan & Gray
    const ATS_COLORS = ['#a855f7', '#374151']; // Purple & Gray

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Resume Strength Score */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg flex items-center justify-between relative overflow-hidden"
            >
                <div className="z-10">
                    <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">Resume Strength</h3>
                    <div className="text-4xl font-bold text-white mb-2">{resumeScore}/100</div>
                    <p className="text-xs text-cyan-400 font-bold">
                        {resumeScore >= 80 ? "Excellent!" : resumeScore >= 60 ? "Good Start" : "Needs Work"}
                    </p>
                </div>
                <div className="w-32 h-32 relative z-10">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={resumeData}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={55}
                                startAngle={90}
                                endAngle={-270}
                                dataKey="value"
                                stroke="none"
                            >
                                {resumeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="text-lg font-bold text-white">{resumeScore}%</span>
                    </div>
                </div>
                {/* Background Glow */}
                <div className="absolute right-0 top-0 w-32 h-32 bg-cyan-500/20 blur-3xl rounded-full -mr-10 -mt-10"></div>
            </motion.div>

            {/* ATS Score */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg flex items-center justify-between relative overflow-hidden"
            >
                <div className="z-10">
                    <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">ATS Compatibility</h3>
                    <div className="text-4xl font-bold text-white mb-2">{atsScore}/100</div>
                    <p className="text-xs text-purple-400 font-bold">
                        {atsScore >= 80 ? "System Ready" : "Optimization Needed"}
                    </p>
                </div>
                <div className="w-32 h-32 relative z-10">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={atsData}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={55}
                                startAngle={180}
                                endAngle={0}
                                dataKey="value"
                                stroke="none"
                            >
                                {atsData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={ATS_COLORS[index % ATS_COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none pt-4">
                        <span className="text-lg font-bold text-white">{atsScore}%</span>
                    </div>
                </div>
                {/* Background Glow */}
                <div className="absolute right-0 top-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full -mr-10 -mt-10"></div>
            </motion.div>
        </div>
    );
};

export default ScoreCharts;
