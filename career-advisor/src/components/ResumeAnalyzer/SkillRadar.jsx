import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const SkillRadar = ({ data }) => {
    // Mock data based on analysis (could be refined in analysisEngine)
    const chartData = [
        { subject: 'Technical', A: data.skills.length * 5 > 100 ? 100 : data.skills.length * 5, fullMark: 100 },
        { subject: 'Soft Skills', A: 60, fullMark: 100 }, // Placeholder logic
        { subject: 'Tools', A: 40, fullMark: 100 },
        { subject: 'Fundamentals', A: 50, fullMark: 100 },
        { subject: 'Projects', A: data.sections.projects ? 80 : 20, fullMark: 100 },
        { subject: 'Experience', A: data.sections.experience ? 70 : 30, fullMark: 100 },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg h-full"
        >
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span>🕸️</span> Skill Profile
            </h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                        <PolarGrid stroke="#374151" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                            name="My Profile"
                            dataKey="A"
                            stroke="#8b5cf6"
                            strokeWidth={2}
                            fill="#8b5cf6"
                            fillOpacity={0.4}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            itemStyle={{ color: '#8b5cf6' }}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
};

export default SkillRadar;
