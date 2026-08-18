import React from 'react';
import { motion } from 'framer-motion';

const PositioningScore = ({ positioning, behindMetrics }) => {
    const { score, behindBy, userAvg, industryAvg } = positioning;
    const circumference = 2 * Math.PI * 70;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-6 rounded-2xl border border-white/10">
            <h3 className="text-white font-bold mb-4 text-center">
                📍 Your Position vs Industry
            </h3>

            <div className="flex flex-col md:flex-row items-center justify-around gap-6">
                {/* Circular Progress */}
                <div className="relative w-48 h-48">
                    <svg className="transform -rotate-90 w-48 h-48">
                        <circle
                            cx="96"
                            cy="96"
                            r="70"
                            stroke="#374151"
                            strokeWidth="12"
                            fill="none"
                        />
                        <motion.circle
                            cx="96"
                            cy="96"
                            r="70"
                            stroke="#22d3ee"
                            strokeWidth="12"
                            fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            strokeLinecap="round"
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset: offset }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold text-white">{score}%</span>
                        <span className="text-gray-400 text-sm">Match Score</span>
                    </div>
                </div>

                {/* Stats */}
                <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <div className="text-gray-400 text-sm">Your Skill Level</div>
                        <div className="text-2xl font-bold text-cyan-400">{userAvg}%</div>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <div className="text-gray-400 text-sm">Industry Average</div>
                        <div className="text-2xl font-bold text-purple-400">{industryAvg}%</div>
                    </div>

                    <div className={`p-4 rounded-xl border ${behindBy > 30 ? 'bg-red-500/10 border-red-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
                        <div className="text-white font-bold text-lg">
                            {behindBy > 0 ? `${behindBy}% Behind` : 'Ahead of Industry!'}
                        </div>
                        <div className="text-gray-300 text-sm mt-1">
                            {behindMetrics.missingSkillsCount} skills to learn
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PositioningScore;
