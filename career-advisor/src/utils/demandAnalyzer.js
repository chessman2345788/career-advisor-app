import skillDemandData, { generateForecast } from '../data/skillDemandData';

// Skill matching with fuzzy logic and synonyms
export const matchSkills = (userSkills) => {
    if (!userSkills || userSkills.length === 0) return [];

    const matched = [];
    const skillNames = Object.keys(skillDemandData);

    userSkills.forEach(userSkill => {
        const normalized = userSkill.trim().toLowerCase();

        // Direct match
        const directMatch = skillNames.find(s => s.toLowerCase() === normalized);
        if (directMatch) {
            matched.push({ original: userSkill, matched: directMatch, data: skillDemandData[directMatch] });
            return;
        }

        // Synonym match
        for (const skillName of skillNames) {
            const skill = skillDemandData[skillName];
            const synonyms = skill.synonyms || [];

            if (synonyms.some(syn => syn.toLowerCase() === normalized)) {
                matched.push({ original: userSkill, matched: skillName, data: skill });
                return;
            }
        }

        // Partial match (contains)
        const partialMatch = skillNames.find(s =>
            s.toLowerCase().includes(normalized) || normalized.includes(s.toLowerCase())
        );
        if (partialMatch) {
            matched.push({ original: userSkill, matched: partialMatch, data: skillDemandData[partialMatch] });
            return;
        }

        // No match - add as unrecognized
        matched.push({ original: userSkill, matched: null, data: null });
    });

    return matched;
};

// Calculate skill gap score
export const calculateGapScore = (userSkills, requiredSkills) => {
    if (requiredSkills.length === 0) return 100;

    const userSkillNames = userSkills.map(s => s.matched).filter(Boolean);
    const missing = requiredSkills.filter(skill => !userSkillNames.includes(skill));

    return Math.round((missing.length / requiredSkills.length) * 100);
};

// Calculate positioning score (how user compares to industry)
export const calculatePositioningScore = (matchedSkills) => {
    if (matchedSkills.length === 0) return { score: 0, behindBy: 100 };

    const validSkills = matchedSkills.filter(s => s.data);
    if (validSkills.length === 0) return { score: 0, behindBy: 100 };

    // Calculate average user skill level (based on present demand)
    const userAvg = validSkills.reduce((sum, s) => sum + s.data.presentDemand, 0) / validSkills.length;

    // Industry average (all skills)
    const allSkills = Object.values(skillDemandData);
    const industryAvg = allSkills.reduce((sum, s) => sum + s.presentDemand, 0) / allSkills.length;

    const score = Math.round((userAvg / industryAvg) * 100);
    const behindBy = Math.max(0, 100 - score);

    return { score, behindBy, userAvg: Math.round(userAvg), industryAvg: Math.round(industryAvg) };
};

// Detect pros and cons
export const detectProsAndCons = (matchedSkills, missingSkills) => {
    const pros = [];
    const cons = [];

    const validSkills = matchedSkills.filter(s => s.data);

    // Analyze user skills
    const hasFoundation = validSkills.some(s =>
        ['HTML', 'CSS', 'JavaScript'].includes(s.matched)
    );

    const hasModernFramework = validSkills.some(s =>
        ['React', 'Vue', 'Angular', 'Next.js', 'Svelte'].includes(s.matched)
    );

    const hasBackend = validSkills.some(s =>
        skillDemandData[s.matched]?.category === 'Backend'
    );

    const hasDatabase = validSkills.some(s =>
        skillDemandData[s.matched]?.category === 'Database'
    );

    const hasVersionControl = validSkills.some(s =>
        ['Git', 'GitHub', 'GitLab'].includes(s.matched)
    );

    const hasDevOps = validSkills.some(s =>
        skillDemandData[s.matched]?.category === 'DevOps'
    );

    const hasAI = validSkills.some(s =>
        skillDemandData[s.matched]?.category === 'AI/ML'
    );

    const risingSkills = validSkills.filter(s => s.data.trend === 'Rising');
    const fallingSkills = validSkills.filter(s => s.data.trend === 'Falling');

    // Generate Pros
    if (hasFoundation) {
        pros.push('Strong foundation in web fundamentals');
    }
    if (hasModernFramework) {
        pros.push('Familiar with modern frontend frameworks');
    }
    if (hasBackend) {
        pros.push('Backend development experience');
    }
    if (hasDatabase) {
        pros.push('Database knowledge');
    }
    if (hasVersionControl) {
        pros.push('Version control proficiency');
    }
    if (hasDevOps) {
        pros.push('DevOps and deployment skills');
    }
    if (hasAI) {
        pros.push('AI/ML expertise - highly valuable');
    }
    if (risingSkills.length > 0) {
        pros.push(`Learning trending technologies (${risingSkills.length} rising skills)`);
    }
    if (validSkills.length >= 10) {
        pros.push('Diverse skill set');
    }

    // Generate Cons
    if (!hasFoundation) {
        cons.push('Missing fundamental web development skills');
    }
    if (!hasModernFramework) {
        cons.push('No modern framework experience');
    }
    if (!hasBackend) {
        cons.push('Limited backend knowledge');
    }
    if (!hasDatabase) {
        cons.push('No database experience');
    }
    if (!hasVersionControl) {
        cons.push('Missing version control skills (Git/GitHub)');
    }
    if (!hasDevOps) {
        cons.push('No DevOps or deployment experience');
    }
    if (fallingSkills.length > 0) {
        cons.push(`Using outdated technologies (${fallingSkills.length} declining skills)`);
    }
    if (validSkills.length < 5) {
        cons.push('Limited skill diversity');
    }

    // Add default messages if empty
    if (pros.length === 0) {
        pros.push('Ready to start learning');
    }
    if (cons.length === 0) {
        cons.push('None - you\'re well-rounded!');
    }

    return { pros, cons };
};

// Analyze risk levels
export const analyzeRisks = (matchedSkills) => {
    const risks = {
        safe: [],
        low: [],
        medium: [],
        high: [],
        veryHigh: []
    };

    matchedSkills.filter(s => s.data).forEach(skill => {
        const riskLevel = skill.data.risk.toLowerCase().replace(' ', '');

        switch (riskLevel) {
            case 'verylow':
                risks.safe.push(skill.matched);
                break;
            case 'low':
                risks.low.push(skill.matched);
                break;
            case 'medium':
                risks.medium.push(skill.matched);
                break;
            case 'high':
                risks.high.push(skill.matched);
                break;
            case 'veryhigh':
                risks.veryHigh.push(skill.matched);
                break;
            default:
                risks.low.push(skill.matched);
        }
    });

    return risks;
};

// Prioritize learning path
export const prioritizeLearningPath = (missingSkills, careerGoal) => {
    // Get all missing skills with their data
    const skillsWithData = missingSkills
        .map(skillName => ({
            name: skillName,
            data: skillDemandData[skillName]
        }))
        .filter(s => s.data);

    // Sort by: 1) Future demand, 2) Growth rate, 3) Present demand
    const sorted = skillsWithData.sort((a, b) => {
        // Prioritize future demand
        if (b.data.futureDemand !== a.data.futureDemand) {
            return b.data.futureDemand - a.data.futureDemand;
        }
        // Then growth rate
        if (b.data.growth !== a.data.growth) {
            return b.data.growth - a.data.growth;
        }
        // Then present demand
        return b.data.presentDemand - a.data.presentDemand;
    });

    // Assign priorities and time estimates
    return sorted.map((skill, index) => {
        let priority = 'Medium';
        let timeEstimate = '4-6 weeks';

        if (index < 3) {
            priority = 'Urgent';
            timeEstimate = '2-4 weeks';
        } else if (index < 6) {
            priority = 'High';
            timeEstimate = '3-5 weeks';
        } else if (index >= sorted.length - 3) {
            priority = 'Optional';
            timeEstimate = '6-8 weeks';
        }

        return {
            name: skill.name,
            priority,
            timeEstimate,
            futureDemand: skill.data.futureDemand,
            growth: skill.data.growth,
            category: skill.data.category
        };
    });
};

// Generate AI recommendations
export const generateRecommendations = (matchedSkills, learningPath, risks) => {
    const recommendations = {
        learnNext: [],
        drop: [],
        futureSafe: [],
        dying: [],
        focus: []
    };

    // What to learn next (top 3 from learning path)
    recommendations.learnNext = learningPath.slice(0, 3).map(s => s.name);

    // What to drop (high risk skills)
    recommendations.drop = [...risks.high, ...risks.veryHigh];

    // Future-safe skills (user already has)
    recommendations.futureSafe = matchedSkills
        .filter(s => s.data && s.data.risk === 'Very Low' && s.data.trend === 'Rising')
        .map(s => s.matched)
        .slice(0, 5);

    // Dying skills (user has but should phase out)
    recommendations.dying = matchedSkills
        .filter(s => s.data && s.data.trend === 'Falling')
        .map(s => s.matched);

    // Focus areas (high priority categories)
    const categories = learningPath.slice(0, 5).map(s => s.category);
    recommendations.focus = [...new Set(categories)];

    return recommendations;
};

// Calculate how far behind
export const calculateBehindMetrics = (gapScore, missingSkills, matchedSkills) => {
    const totalRequired = missingSkills.length + matchedSkills.filter(s => s.data).length;
    const currentSkillsCount = matchedSkills.filter(s => s.data).length;
    const futureSkillsNeeded = missingSkills.filter(skillName => {
        const data = skillDemandData[skillName];
        return data && data.futureDemand > 70;
    }).length;

    // Estimate time to job-ready (2 weeks per skill on average)
    const weeksNeeded = Math.ceil(missingSkills.length * 2);

    return {
        behindPercentage: gapScore,
        currentSkillsCount,
        missingSkillsCount: missingSkills.length,
        futureSkillsNeeded,
        timeToJobReady: `${weeksNeeded}-${weeksNeeded + 2} weeks`
    };
};

// Main analysis function
export const analyzeSkillDemand = (userSkillsInput, careerGoal = null) => {
    // Parse user skills
    const userSkills = Array.isArray(userSkillsInput)
        ? userSkillsInput
        : userSkillsInput.split(',').map(s => s.trim()).filter(Boolean);

    // Match user skills
    const matchedSkills = matchSkills(userSkills);

    // Get all skills for comparison (top 30 most demanded)
    const allSkills = Object.entries(skillDemandData)
        .sort((a, b) => b[1].futureDemand - a[1].futureDemand)
        .slice(0, 30)
        .map(([name]) => name);

    // Find missing skills
    const userSkillNames = matchedSkills.map(s => s.matched).filter(Boolean);
    const missingSkills = allSkills.filter(skill => !userSkillNames.includes(skill));

    // Calculate scores
    const gapScore = calculateGapScore(matchedSkills, allSkills);
    const positioning = calculatePositioningScore(matchedSkills);

    // Detect pros and cons
    const { pros, cons } = detectProsAndCons(matchedSkills, missingSkills);

    // Analyze risks
    const risks = analyzeRisks(matchedSkills);

    // Prioritize learning
    const learningPath = prioritizeLearningPath(missingSkills, careerGoal);

    // Generate recommendations
    const recommendations = generateRecommendations(matchedSkills, learningPath, risks);

    // Calculate behind metrics
    const behindMetrics = calculateBehindMetrics(gapScore, missingSkills, matchedSkills);

    return {
        matchedSkills,
        missingSkills,
        gapScore,
        positioning,
        pros,
        cons,
        risks,
        learningPath,
        recommendations,
        behindMetrics
    };
};

export default analyzeSkillDemand;
