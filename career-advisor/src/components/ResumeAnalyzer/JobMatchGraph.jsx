import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';

const JobMatchGraph = ({ matches }) => {
    // Top 5 Matches
    const data = matches.slice(0, 5);
    const COLORS = ['#22d3ee', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef'];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg h-full"
        >
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span>💼</span> Job Role Match
            </h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} layout="vertical" margin={{ left: 40 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis dataKey="role" type="category" width={100} tick={{ fill: '#fff', fontSize: 11, fontWeight: 500 }} axisLine={false} tickLine={false} />
                        <Tooltip
                            cursor={{ fill: '#374151', opacity: 0.2 }}
                            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                        />
                        <Bar dataKey="percentage" radius={[0, 4, 4, 0]} barSize={20}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
};

export default JobMatchGraph;
