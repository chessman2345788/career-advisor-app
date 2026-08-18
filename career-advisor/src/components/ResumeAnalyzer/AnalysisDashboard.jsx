import React from 'react';
import { motion } from 'framer-motion';
import ScoreCharts from './ScoreCharts';
import SkillRadar from './SkillRadar';
import JobMatchGraph from './JobMatchGraph';
import SuggestionsPanel from './SuggestionsPanel';

const AnalysisDashboard = ({ analysisData }) => {
    if (!analysisData) return null;

    const { score, atsScore, matches, suggestions, data } = analysisData;

    return (
        <div className="animate-fade-in space-y-6">
            {/* Header Stats */}
            <ScoreCharts resumeScore={score} atsScore={atsScore} />

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="h-96">
                    <SkillRadar data={data} />
                </div>
                <div className="h-96">
                    <JobMatchGraph matches={matches} />
                </div>
            </div>

            {/* Suggestions */}
            <SuggestionsPanel suggestions={suggestions} />
        </div>
    );
};

export default AnalysisDashboard;
