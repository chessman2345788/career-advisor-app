import React from 'react';
import { motion } from 'framer-motion';

const RiskMeter = ({ risks }) => {
    const riskLevels = [
        { key: 'safe', label: 'Safe', color: 'bg-green-500', textColor: 'text-green-400', icon: '✅' },
        { key: 'low', label: 'Low Risk', color: 'bg-blue-500', textColor: 'text-blue-400', icon: '🔵' },
        { key: 'medium', label: 'Medium Risk', color: 'bg-yellow-500', textColor: 'text-yellow-400', icon: '⚠️' },
        { key: 'high', label: 'High Risk', color: 'bg-orange-500', textColor: 'text-orange-400', icon: '🔶' },
        { key: 'veryHigh', label: 'Very High Risk', color: 'bg-red-500', textColor: 'text-red-400', icon: '🔴' }
    ];

    return (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                🎯 AI Future Safety Index
            </h3>
            <p className="text-gray-400 text-sm mb-4">
                Risk assessment for your current skills
            </p>

            <div className="space-y-4">
                {riskLevels.map((level, index) => {
                    const skills = risks[level.key] || [];
                    if (skills.length === 0) return null;

                    return (
                        <motion.div
                            key={level.key}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-4 rounded-xl bg-black/20 border border-white/10"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-xl">{level.icon}</span>
                                <span className={`font-bold ${level.textColor}`}>{level.label}</span>
                                <span className="text-gray-400 text-sm">({skills.length})</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {skills.map(skill => (
                                    <span
                                        key={skill}
                                        className={`px-3 py-1 rounded-full ${level.color} bg-opacity-20 border border-white/20 text-white text-sm`}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default RiskMeter;
