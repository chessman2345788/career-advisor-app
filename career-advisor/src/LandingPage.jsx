import React from 'react';
import ModernHomePage from './components/ModernHomePage';

const LandingPage = ({ onStartAnalysis, onAskMentor }) => {
    return <ModernHomePage setView={onStartAnalysis} />;
};

export default LandingPage;
