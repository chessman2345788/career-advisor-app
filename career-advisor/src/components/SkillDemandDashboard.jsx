import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import analyzeSkillDemand from '../utils/demandAnalyzer';
import SkillHeatmap from './SkillDemand/SkillHeatmap';
import FutureDemandChart from './SkillDemand/FutureDemandChart';
import SkillGapBarChart from './SkillDemand/SkillGapBarChart';
import RiskMeter from './SkillDemand/RiskMeter';
import PositioningScore from './SkillDemand/PositioningScore';
import ProsConsPanel from './SkillDemand/ProsConsPanel';
import LearningPath from './SkillDemand/LearningPath';

const SkillDemandDashboard = ({ setView }) => {
    const [skills, setSkills] = useState('');
    const [careerGoal, setCareerGoal] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');

    const handleAnalyze = () => {
        if (!skills.trim()) return;

        const result = analyzeSkillDemand(skills, careerGoal || null);
        setAnalysis(result);
    };

    const topSkills = analysis
        ? [...analysis.matchedSkills.filter(s => s.matched).map(s => s.matched), ...analysis.missingSkills.slice(0, 10)]
        : [];

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            🗺️ Skill Demand Heatmap
                        </h1>
                        <p className="text-gray-400">
                            Real-time skill demand analysis with future predictions
                        </p>
                    </div>
                    <button
                        onClick={() => setView('home')}
                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                        ← Back
                    </button>
                </div>

                {/* Input Form */}
                <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-6 rounded-2xl border border-white/10 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-cyan-300 font-bold mb-2">
                                Your Current Skills *
                            </label>
                            <input
                                type="text"
                                value={skills}
                                onChange={(e) => setSkills(e.target.value)}
                                placeholder="e.g., HTML, CSS, JavaScript, React"
                                className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            />
                            <p className="text-gray-400 text-xs mt-1">
                                Separate skills with commas
                            </p>
                        </div>

                        <div>
                            <label className="block text-purple-300 font-bold mb-2">
                                Career Goal (Optional)
                            </label>
                            <input
                                type="text"
                                value={careerGoal}
                                onChange={(e) => setCareerGoal(e.target.value)}
                                placeholder="e.g., Frontend Developer"
                                className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-white placeholder-gray-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        disabled={!skills.trim()}
                        className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                    >
                        🔍 Analyze Skill Demand
                    </button>
                </div>

                {/* Results */}
                {analysis && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        {/* Key Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                                <div className="text-4xl font-bold text-cyan-400">
                                    {analysis.behindMetrics.behindPercentage}%
                                </div>
                                <div className="text-gray-400 mt-2">Skill Gap</div>
                            </div>

                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                                <div className="text-4xl font-bold text-purple-400">
                                    {analysis.behindMetrics.missingSkillsCount}
                                </div>
                                <div className="text-gray-400 mt-2">Skills to Learn</div>
                            </div>

                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                                <div className="text-4xl font-bold text-green-400">
                                    {analysis.behindMetrics.timeToJobReady}
                                </div>
                                <div className="text-gray-400 mt-2">Time to Job-Ready</div>
                            </div>
                        </div>

                        {/* Positioning Score */}
                        <PositioningScore
                            positioning={analysis.positioning}
                            behindMetrics={analysis.behindMetrics}
                        />

                        {/* Tabs */}
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {['overview', 'heatmap', 'predictions', 'gap', 'risks', 'path'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-3 rounded-xl font-bold capitalize whitespace-nowrap transition-all ${activeTab === tab
                                            ? 'bg-cyan-500 text-white'
                                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <AnimatePresence mode="wait">
                            {activeTab === 'overview' && (
                                <motion.div
                                    key="overview"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-6"
                                >
                                    <ProsConsPanel pros={analysis.pros} cons={analysis.cons} />

                                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                        <h3 className="text-white font-bold mb-4">📊 Summary</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
                                            <div>
                                                <span className="text-gray-400">You are </span>
                                                <span className="text-red-400 font-bold">
                                                    {analysis.behindMetrics.behindPercentage}% behind
                                                </span>
                                                <span className="text-gray-400"> industry expectations</span>
                                            </div>
                                            <div>
                                                <span className="text-gray-400">You need </span>
                                                <span className="text-cyan-400 font-bold">
                                                    {analysis.behindMetrics.missingSkillsCount} skills
                                                </span>
                                                <span className="text-gray-400"> to match current demand</span>
                                            </div>
                                            <div>
                                                <span className="text-gray-400">You need </span>
                                                <span className="text-purple-400 font-bold">
                                                    {analysis.behindMetrics.futureSkillsNeeded} skills
                                                </span>
                                                <span className="text-gray-400"> to match future demand</span>
                                            </div>
                                            <div>
                                                <span className="text-gray-400">Time to become job-ready: </span>
                                                <span className="text-green-400 font-bold">
                                                    {analysis.behindMetrics.timeToJobReady}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === 'heatmap' && (
                                <motion.div
                                    key="heatmap"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <SkillHeatmap skills={topSkills} />
                                </motion.div>
                            )}

                            {activeTab === 'predictions' && (
                                <motion.div
                                    key="predictions"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <FutureDemandChart skills={topSkills} />
                                </motion.div>
                            )}

                            {activeTab === 'gap' && (
                                <motion.div
                                    key="gap"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <SkillGapBarChart
                                        userSkills={analysis.matchedSkills}
                                        topSkills={topSkills}
                                    />
                                </motion.div>
                            )}

                            {activeTab === 'risks' && (
                                <motion.div
                                    key="risks"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <RiskMeter risks={analysis.risks} />
                                </motion.div>
                            )}

                            {activeTab === 'path' && (
                                <motion.div
                                    key="path"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <LearningPath
                                        learningPath={analysis.learningPath}
                                        recommendations={analysis.recommendations}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default SkillDemandDashboard;
