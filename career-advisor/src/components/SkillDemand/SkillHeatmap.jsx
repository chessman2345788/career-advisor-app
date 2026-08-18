import React from 'react';
import { motion } from 'framer-motion';
import skillDemandData from '../../data/skillDemandData';

const SkillHeatmap = ({ skills }) => {
    // Get color based on trend and demand
    const getColor = (skill) => {
        const data = skillDemandData[skill];
        if (!data) return 'bg-gray-500';

        if (data.trend === 'Rising' && data.futureDemand >= 75) {
            return 'bg-green-500'; // Dark Green - High rising
        } else if (data.trend === 'Rising') {
            return 'bg-green-400'; // Light Green - Rising
        } else if (data.trend === 'Falling') {
            return 'bg-red-500'; // Red - Falling
        } else {
            // Stable - Blue for foundational, Yellow for others
            if (['HTML', 'CSS', 'JavaScript', 'Git'].includes(skill)) {
                return 'bg-blue-500'; // Blue - Foundational
            }
            return 'bg-yellow-500'; // Yellow - Stable
        }
    };

    const getIntensity = (demand) => {
        if (demand >= 80) return '100';
        if (demand >= 60) return '75';
        if (demand >= 40) return '50';
        return '25';
    };

    return (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                🗺️ Skill Demand Heatmap
            </h3>
            <p className="text-gray-400 text-sm mb-4">
                🟩 Rising | 🟦 Foundational | 🟨 Stable | 🟥 Falling
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {skills.map((skill, index) => {
                    const data = skillDemandData[skill];
                    if (!data) return null;

                    return (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className={`${getColor(skill)} bg-opacity-${getIntensity(data.futureDemand)} p-4 rounded-xl border border-white/20 hover:scale-105 transition-transform cursor-pointer group relative`}
                        >
                            <div className="text-white font-bold text-sm mb-1">{skill}</div>
                            <div className="text-white/80 text-2xl font-bold">{data.futureDemand}</div>
                            <div className="text-white/60 text-xs">
                                {data.growth > 0 ? '+' : ''}{data.growth}%
                            </div>

                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                                <div className="bg-black/90 text-white text-xs p-3 rounded-lg whitespace-nowrap">
                                    <div className="font-bold mb-1">{skill}</div>
                                    <div>Present: {data.presentDemand}</div>
                                    <div>Future: {data.futureDemand}</div>
                                    <div>Growth: {data.growth}%</div>
                                    <div>Risk: {data.risk}</div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default SkillHeatmap;
