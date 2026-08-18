import React from 'react';
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line
} from 'recharts';
import { motion } from 'framer-motion';

const RoadmapAnalytics = ({ analysisResult }) => {
    if (!analysisResult || !analysisResult.milestones) return null;

    // Prepare data for Radar Chart (Skills)
    const skillsData = analysisResult.milestones.flatMap(m => m.tasks).map(task => ({
        subject: task.title.replace('Learn ', ''),
        A: task.difficultyLevel || 50, // Current/Required Level
        fullMark: 100
    })).slice(0, 6); // Limit to top 6 for cleanliness

    // Prepare data for Milestone Progress (Bar Chart)
    const milestoneData = analysisResult.milestones.map(m => ({
        name: m.week,
        tasks: m.tasks.length,
        completed: 0 // Will be updated dynamically in parent
    }));

    // Prepare data for Time Allocation (Simple Bar)
    const timeData = analysisResult.milestones.flatMap(m => m.tasks).map(task => ({
        name: task.title.replace('Learn ', ''),
        hours: task.timeAllocation || 10
    })).slice(0, 5);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Radar Chart - Skills Analysis */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg"
            >
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span>🕸️</span> Skill Radar
                </h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillsData}>
                            <PolarGrid stroke="#374151" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar
                                name="Skill Level"
                                dataKey="A"
                                stroke="#22d3ee"
                                strokeWidth={2}
                                fill="#22d3ee"
                                fillOpacity={0.3}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                                itemStyle={{ color: '#22d3ee' }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* Bar Chart - Milestone Progress */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg"
            >
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span>📊</span> Milestone Load
                </h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={milestoneData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                            <Tooltip
                                cursor={{ fill: '#374151', opacity: 0.2 }}
                                contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            />
                            <Bar dataKey="tasks" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={30} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* Line Chart - Time Allocation */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg"
            >
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span>⏱️</span> Time Investment (Hrs)
                </h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={timeData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
                            <XAxis type="number" tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                            <YAxis dataKey="name" type="category" width={80} tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                            <Tooltip
                                cursor={{ fill: '#374151', opacity: 0.2 }}
                                contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            />
                            <Bar dataKey="hours" fill="#f472b6" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </div>
    );
};

export default RoadmapAnalytics;
