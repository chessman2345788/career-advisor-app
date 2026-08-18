import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import skillDemandData from '../../data/skillDemandData';

const SkillGapBarChart = ({ userSkills, topSkills }) => {
    // Create data for bar chart
    const data = topSkills.slice(0, 10).map(skillName => {
        const hasSkill = userSkills.some(s => s.matched === skillName);
        const skillData = skillDemandData[skillName];

        return {
            skill: skillName,
            userLevel: hasSkill ? skillData.presentDemand : 0,
            industryLevel: skillData.futureDemand
        };
    });

    return (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                📊 Skill Gap Comparison (You vs Industry)
            </h3>
            <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis type="number" stroke="#9CA3AF" domain={[0, 100]} />
                    <YAxis dataKey="skill" type="category" stroke="#9CA3AF" width={120} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1f2937',
                            border: '1px solid #374151',
                            borderRadius: '8px'
                        }}
                    />
                    <Legend />
                    <Bar dataKey="userLevel" fill="#22d3ee" name="Your Level" />
                    <Bar dataKey="industryLevel" fill="#8b5cf6" name="Industry Standard" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SkillGapBarChart;
