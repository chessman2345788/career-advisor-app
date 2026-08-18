import { careerData } from '../data/careerData';

export const generateRoadmap = (formData) => {
    const { careerStage, careerGoal, skillLevel, dailyTime, strengths } = formData;

    const career = careerData[careerGoal];
    if (!career) {
        return null;
    }

    // Calculate skill gap
    const requiredSkills = career.requiredSkills || [];
    const currentSkills = estimateCurrentSkills(skillLevel, requiredSkills);
    const missingSkills = requiredSkills.filter(
        skill => !currentSkills.some(cs => cs.name === skill.name)
    );

    // Group missing skills by priority
    const highPriority = missingSkills.filter(s => s.priority === "High");
    const mediumPriority = missingSkills.filter(s => s.priority === "Medium");
    const lowPriority = missingSkills.filter(s => s.priority === "Low");

    // Calculate total hours needed
    const totalHours = missingSkills.reduce((sum, skill) => sum + (skill.hours || 10), 0);
    const weeksNeeded = Math.ceil(totalHours / (dailyTime * 7));

    // Adjust weekly plan based on time availability
    const weeklyPlan = career.weeklyPlan || [];
    const adjustedPlan = adjustPlanForTime(weeklyPlan, dailyTime, weeksNeeded);

    // Calculate daily breakdown
    const dailyPlan = calculateDailyPlan(dailyTime);

    // Skill categories for radar chart
    const skillCategories = calculateSkillCategories(currentSkills, requiredSkills);

    // Learning time distribution
    const timeDistribution = calculateTimeDistribution(missingSkills);

    // Progress tracking
    const totalTasks = adjustedPlan.reduce((sum, week) => sum + (week.tasks?.length || 0), 0);
    const totalProjects = adjustedPlan.reduce((sum, week) => sum + (week.projects?.length || 0), 0);

    return {
        careerGoal,
        careerStage,
        skillLevel,
        dailyTime,
        strengths,
        skillGap: {
            current: currentSkills,
            required: requiredSkills,
            missing: missingSkills,
            highPriority,
            mediumPriority,
            lowPriority
        },
        timeline: {
            totalWeeks: weeksNeeded,
            totalHours,
            weeklyPlan: adjustedPlan
        },
        dailyPlan,
        skillCategories,
        timeDistribution,
        projects: career.projects || { beginner: [], intermediate: [], advanced: [] },
        stats: {
            totalTasks,
            totalProjects,
            completionPercentage: 0
        }
    };
};

const estimateCurrentSkills = (skillLevel, requiredSkills) => {
    // Cap at 60% to ensure there are always skills to learn
    // Even advanced users (80-100%) will have 40% skills to learn
    const cappedLevel = Math.min(skillLevel, 60);
    const percentage = cappedLevel / 100;
    const count = Math.floor(requiredSkills.length * percentage);

    // Prioritize fundamentals and high-priority skills first
    const sorted = [...requiredSkills].sort((a, b) => {
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        const categoryOrder = { Fundamentals: 3, Core: 2, Framework: 1, Advanced: 0 };

        // First sort by priority
        const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
        if (priorityDiff !== 0) return priorityDiff;

        // Then by category (fundamentals first)
        return (categoryOrder[b.category] || 0) - (categoryOrder[a.category] || 0);
    });

    return sorted.slice(0, count);
};

const adjustPlanForTime = (weeklyPlan, dailyTime, weeksNeeded) => {
    if (!weeklyPlan || weeklyPlan.length === 0) {
        return generateDefaultPlan(weeksNeeded);
    }

    // If user has less time, extend the plan
    if (dailyTime < 2) {
        return weeklyPlan.map(week => ({
            ...week,
            duration: "2 weeks"
        }));
    }

    return weeklyPlan;
};

const generateDefaultPlan = (weeks) => {
    const plan = [];
    for (let i = 1; i <= weeks; i++) {
        plan.push({
            week: `Week ${i}`,
            title: `Learning Phase ${i}`,
            concepts: ["Core concepts", "Practice exercises"],
            tasks: ["Complete tutorials", "Build projects"],
            projects: [],
            resources: { docs: [], videos: [], courses: [] }
        });
    }
    return plan;
};

const calculateDailyPlan = (dailyTime) => {
    const hours = dailyTime;
    return {
        learning: Math.floor(hours * 0.5),
        practice: Math.floor(hours * 0.3),
        projects: Math.floor(hours * 0.2),
        breakdown: [
            { activity: "Learning", hours: Math.floor(hours * 0.5), color: "#22d3ee" },
            { activity: "Practice", hours: Math.floor(hours * 0.3), color: "#a855f7" },
            { activity: "Projects", hours: Math.floor(hours * 0.2), color: "#f59e0b" }
        ]
    };
};

const calculateSkillCategories = (current, required) => {
    const categories = {
        "Technical Skills": 0,
        "Soft Skills": 0,
        "Tools": 0,
        "Fundamentals": 0,
        "Advanced": 0
    };

    const categoryMap = {
        "Core": "Technical Skills",
        "Framework": "Technical Skills",
        "Language": "Technical Skills",
        "Tools": "Tools",
        "Fundamentals": "Fundamentals",
        "Advanced": "Advanced"
    };

    current.forEach(skill => {
        const cat = categoryMap[skill.category] || "Technical Skills";
        categories[cat] += 20;
    });

    return Object.keys(categories).map(key => ({
        subject: key,
        value: Math.min(categories[key], 100),
        fullMark: 100
    }));
};

const calculateTimeDistribution = (missingSkills) => {
    const distribution = {
        Basics: 0,
        Core: 0,
        Advanced: 0,
        Projects: 0
    };

    missingSkills.forEach(skill => {
        if (skill.priority === "High") {
            if (skill.category === "Fundamentals") {
                distribution.Basics += skill.hours || 10;
            } else {
                distribution.Core += skill.hours || 10;
            }
        } else if (skill.priority === "Low") {
            distribution.Advanced += skill.hours || 10;
        }
    });

    distribution.Projects = Math.floor((distribution.Basics + distribution.Core + distribution.Advanced) * 0.3);

    return Object.keys(distribution).map(key => ({
        name: key,
        value: distribution[key],
        color: {
            Basics: "#22d3ee",
            Core: "#8b5cf6",
            Advanced: "#f59e0b",
            Projects: "#10b981"
        }[key]
    }));
};

// Legacy functions for backward compatibility
export const calculateSkillGap = (currentSkills, desiredCareer) => {
    const career = careerData[desiredCareer];
    if (!career) return null;

    const requiredSkills = career.requiredSkills || [];
    const current = Array.isArray(currentSkills) ? currentSkills : currentSkills.split(',').map(s => s.trim()).filter(Boolean);

    // Find matched skills
    const matched = requiredSkills.filter(skill =>
        current.some(cs => cs.toLowerCase().includes(skill.name.toLowerCase()) || skill.name.toLowerCase().includes(cs.toLowerCase()))
    );

    // Find missing skills
    const missing = requiredSkills.filter(skill =>
        !current.some(cs => cs.toLowerCase().includes(skill.name.toLowerCase()) || skill.name.toLowerCase().includes(cs.toLowerCase()))
    );

    // Calculate gap score (percentage of skills you have)
    const gapScore = requiredSkills.length > 0
        ? Math.round((matched.length / requiredSkills.length) * 100)
        : 0;

    return {
        matched,
        missing,
        gapScore,
        currentSkills: current,
        requiredSkills
    };
};

export const generateRoadmapFromGap = (skillGapResult) => {
    return {
        role: "Custom Path",
        totalWeeks: 8,
        milestones: [],
        suggestedPaths: []
    };
};
