import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { generateForecast } from '../../data/skillDemandData';

const FutureDemandChart = ({ skills }) => {
    // Generate data for line chart
    const months = ['Now', 'Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'];

    const data = months.map((month, index) => {
        const point = { month };
        skills.slice(0, 6).forEach(skill => {
            const forecast = generateForecast(skill);
            point[skill] = forecast[index];
        });
        return point;
    });

    const colors = ['#22d3ee', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#ec4899'];

    return (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                📈 Future Demand Predictions (6 Months)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" domain={[0, 100]} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1f2937',
                            border: '1px solid #374151',
                            borderRadius: '8px'
                        }}
                    />
                    <Legend />
                    {skills.slice(0, 6).map((skill, index) => (
                        <Line
                            key={skill}
                            type="monotone"
                            dataKey={skill}
                            stroke={colors[index]}
                            strokeWidth={2}
                            dot={{ fill: colors[index], r: 4 }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default FutureDemandChart;
