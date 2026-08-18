import React from 'react';
import { motion } from 'framer-motion';

const LearningPath = ({ learningPath, recommendations }) => {
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'Urgent':
                return 'bg-red-500 text-white';
            case 'High':
                return 'bg-orange-500 text-white';
            case 'Medium':
                return 'bg-yellow-500 text-black';
            case 'Optional':
                return 'bg-blue-500 text-white';
            default:
                return 'bg-gray-500 text-white';
        }
    };

    return (
        <div className="space-y-6">
            {/* AI Recommendations */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-6 rounded-2xl border border-purple-500/20">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2 text-lg">
                    🤖 AI Recommendations
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Learn Next */}
                    {recommendations.learnNext.length > 0 && (
                        <div className="bg-black/20 p-4 rounded-xl">
                            <div className="text-cyan-400 font-bold mb-2">🎯 Learn Next</div>
                            <div className="space-y-1">
                                {recommendations.learnNext.map((skill, i) => (
                                    <div key={i} className="text-white text-sm">• {skill}</div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Drop */}
                    {recommendations.drop.length > 0 && (
                        <div className="bg-black/20 p-4 rounded-xl">
                            <div className="text-red-400 font-bold mb-2">🚫 Consider Dropping</div>
                            <div className="space-y-1">
                                {recommendations.drop.map((skill, i) => (
                                    <div key={i} className="text-white text-sm">• {skill}</div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Future Safe */}
                    {recommendations.futureSafe.length > 0 && (
                        <div className="bg-black/20 p-4 rounded-xl">
                            <div className="text-green-400 font-bold mb-2">✅ Future-Safe Skills</div>
                            <div className="space-y-1">
                                {recommendations.futureSafe.map((skill, i) => (
                                    <div key={i} className="text-white text-sm">• {skill}</div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Focus Areas */}
                    {recommendations.focus.length > 0 && (
                        <div className="bg-black/20 p-4 rounded-xl">
                            <div className="text-yellow-400 font-bold mb-2">🔥 Focus Areas</div>
                            <div className="space-y-1">
                                {recommendations.focus.map((area, i) => (
                                    <div key={i} className="text-white text-sm">• {area}</div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Prioritized Learning Path */}
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2 text-lg">
                    🗺️ Prioritized Learning Path
                </h3>

                <div className="space-y-3">
                    {learningPath.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center gap-4 p-4 rounded-xl bg-black/20 border border-white/10 hover:border-cyan-500/30 transition-colors"
                        >
                            <div className="text-2xl font-bold text-gray-500 w-8">
                                {index + 1}
                            </div>

                            <div className="flex-1">
                                <div className="text-white font-bold">{item.name}</div>
                                <div className="text-gray-400 text-sm">{item.category}</div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(item.priority)}`}>
                                    {item.priority}
                                </span>
                                <span className="text-gray-400 text-sm whitespace-nowrap">
                                    ⏱ {item.timeEstimate}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LearningPath;
