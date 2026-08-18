import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CAREER_STAGES, CAREER_GOALS, STRENGTHS, TIME_OPTIONS } from '../data/careerData';

const RoadmapInput = ({ onGenerate, setView }) => {
    const [formData, setFormData] = useState({
        careerStage: "",
        careerGoal: "",
        skillLevel: 20,
        dailyTime: 2,
        strengths: []
    });

    const [searchTerm, setSearchTerm] = useState("");

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleStrength = (strength) => {
        setFormData(prev => ({
            ...prev,
            strengths: prev.strengths.includes(strength)
                ? prev.strengths.filter(s => s !== strength)
                : [...prev.strengths, strength]
        }));
    };

    const handleSubmit = () => {
        if (!formData.careerStage || !formData.careerGoal) {
            alert("Please select career stage and goal");
            return;
        }
        onGenerate(formData);
    };

    const filteredCareers = CAREER_GOALS.filter(career =>
        career.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden" style={{ background: '#F9FAFB' }}>
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(8,145,178,0.06)' }}></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(249,115,22,0.04)' }}></div>
            </div>

            <div className="relative z-10 w-full max-w-4xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <button
                        onClick={() => setView('home')}
                        className="absolute left-0 top-0 p-2 rounded-full bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-2 border border-slate-200"
                    >
                        <span>←</span> Back
                    </button>
                    <div className="inline-block p-3 rounded-2xl border mb-4" style={{ background: 'rgba(8,145,178,0.08)', borderColor: 'rgba(8,145,178,0.2)' }}>
                        <span className="text-4xl">🎯</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: '#0891B2' }}>
                        Build Your Career Roadmap
                    </h1>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
                        Answer 5 quick questions to get a personalized learning path with projects, resources, and timelines.
                    </p>
                </div>

                {/* Form Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/50 space-y-8"
                >
                    {/* 1. Career Stage */}
                    <div>
                        <label className="block text-sm font-bold uppercase tracking-wide mb-3 flex items-center gap-2" style={{ color: '#0891B2' }}>
                            <span>1️⃣</span> Current Career Stage
                        </label>
                        <select
                            value={formData.careerStage}
                            onChange={(e) => handleChange('careerStage', e.target.value)}
                            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                        >
                            <option value="">Select your stage...</option>
                            {CAREER_STAGES.map(stage => (
                                <option key={stage} value={stage}>{stage}</option>
                            ))}
                        </select>
                    </div>

                    {/* 2. Career Goal */}
                    <div>
                        <label className="block text-sm font-bold uppercase tracking-wide mb-3 flex items-center gap-2" style={{ color: '#0891B2' }}>
                            <span>2️⃣</span> Choose Career Goal
                        </label>
                        <input
                            type="text"
                            placeholder="Search careers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all mb-3"
                        />
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
                            {filteredCareers.map(career => (
                                <button
                                    key={career}
                                    onClick={() => handleChange('careerGoal', career)}
                                    className={`p-3 rounded-xl text-left transition-all ${formData.careerGoal === career
                                            ? 'border-2 text-cyan-700'
                                            : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                                        }`}
                                    style={formData.careerGoal === career ? { background: 'rgba(8,145,178,0.08)', borderColor: '#0891B2' } : {}}
                                >
                                    <div className="font-bold text-sm">{career}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 3. Skill Level */}
                    <div>
                        <label className="block text-sm font-bold uppercase tracking-wide mb-3 flex items-center gap-2" style={{ color: '#0891B2' }}>
                            <span>3️⃣</span> Current Skill Level: <span style={{ color: '#0F172A' }}>{formData.skillLevel}%</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={formData.skillLevel}
                            onChange={(e) => handleChange('skillLevel', parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                        />
                        <div className="flex justify-between text-xs mt-2" style={{ color: '#94A3B8' }}>
                            <span>Beginner</span>
                            <span>Intermediate</span>
                            <span>Advanced</span>
                        </div>
                    </div>

                    {/* 4. Daily Time */}
                    <div>
                        <label className="block text-sm font-bold uppercase tracking-wide mb-3 flex items-center gap-2" style={{ color: '#0891B2' }}>
                            <span>4️⃣</span> Daily Available Time
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {TIME_OPTIONS.map(option => (
                                <button
                                    key={option.value}
                                    onClick={() => handleChange('dailyTime', option.value)}
                                    className={`p-4 rounded-xl transition-all ${formData.dailyTime === option.value
                                            ? 'border-2 text-orange-700'
                                            : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                                        }`}
                                    style={formData.dailyTime === option.value ? { background: 'rgba(249,115,22,0.08)', borderColor: '#F97316' } : {}}
                                >
                                    <div className="font-bold">{option.label}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 5. Strengths */}
                    <div>
                        <label className="block text-sm font-bold uppercase tracking-wide mb-3 flex items-center gap-2" style={{ color: '#0891B2' }}>
                            <span>5️⃣</span> Your Strengths (Select all that apply)
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {STRENGTHS.map(strength => (
                                <button
                                    key={strength}
                                    onClick={() => toggleStrength(strength)}
                                    className={`p-3 rounded-xl transition-all flex items-center gap-2 ${formData.strengths.includes(strength)
                                            ? 'border-2 text-cyan-700'
                                            : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                                        }`}
                                    style={formData.strengths.includes(strength) ? { background: 'rgba(8,145,178,0.08)', borderColor: '#0891B2' } : {}}
                                >
                                    <span>{formData.strengths.includes(strength) ? '✓' : '○'}</span>
                                    <span className="font-medium text-sm">{strength}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button
                            onClick={handleSubmit}
                            className="w-full group relative px-8 py-5 rounded-full text-white font-bold text-lg shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
                            style={{ background: '#0891B2', boxShadow: '0 10px 25px -5px rgba(8,145,178,0.35)' }}
                        >
                            <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-700 ease-in-out skew-x-12"></div>
                            <span className="relative flex items-center justify-center gap-2">
                                🚀 Generate My Personalized Roadmap
                                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                            </span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default RoadmapInput;
