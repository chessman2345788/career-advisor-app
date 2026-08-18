export const calculateResumeScore = (data) => {
    let score = 0;

    // 1. Skills Score (Max 30)
    if (data.skills.length > 10) score += 30;
    else if (data.skills.length > 5) score += 20;
    else score += 10;

    // 2. Sections Score (Max 40)
    if (data.sections.experience) score += 10;
    if (data.sections.education) score += 10;
    if (data.sections.projects) score += 10;
    if (data.sections.certifications) score += 5;
    if (data.sections.achievements) score += 5;

    // 3. Contact Info (Max 10)
    if (data.contact.email) score += 5;
    if (data.contact.phone) score += 5;

    // 4. Length/Content (Max 20)
    const wordCount = data.rawText.split(/\s+/).length;
    if (wordCount > 200 && wordCount < 1000) score += 20;
    else if (wordCount > 100) score += 10;

    return Math.min(100, score);
};

export const calculateATSScore = (data) => {
    let score = 0;

    // Keywords (Max 40)
    const keywords = ["team", "led", "developed", "managed", "created", "analyzed", "designed"];
    const foundKeywords = keywords.filter(k => data.rawText.toLowerCase().includes(k));
    score += (foundKeywords.length / keywords.length) * 40;

    // Formatting (Simulated) (Max 30)
    // Assume text extraction success implies decent formatting
    if (data.rawText.length > 500) score += 30;
    else score += 15;

    // Section Headers (Max 30)
    const headers = ["education", "experience", "skills", "projects"];
    const foundHeaders = headers.filter(h => data.rawText.toLowerCase().includes(h));
    score += (foundHeaders.length / headers.length) * 30;

    return Math.round(score);
};

export const analyzeJobMatch = (skills) => {
    const roles = {
        "Frontend Developer": ["html", "css", "javascript", "react", "typescript", "git"],
        "Backend Developer": ["node.js", "python", "java", "sql", "mongodb", "aws"],
        "Data Analyst": ["python", "sql", "data analysis", "excel", "tableau"],
        "Full Stack Developer": ["javascript", "react", "node.js", "sql", "git"],
        "Mobile Developer": ["react native", "flutter", "swift", "kotlin", "java"]
    };

    const matches = Object.entries(roles).map(([role, requiredSkills]) => {
        const matchCount = requiredSkills.filter(req => skills.includes(req)).length;
        const percentage = Math.round((matchCount / requiredSkills.length) * 100);
        return { role, percentage };
    });

    return matches.sort((a, b) => b.percentage - a.percentage);
};

export const generateSuggestions = (data) => {
    const suggestions = [];

    if (!data.sections.projects) {
        suggestions.push({ type: "critical", text: "Add a 'Projects' section to showcase practical application of your skills." });
    }
    if (!data.sections.certifications) {
        suggestions.push({ type: "improvement", text: "Consider adding relevant certifications to validate your expertise." });
    }
    if (data.skills.length < 5) {
        suggestions.push({ type: "critical", text: "Your skills section is sparse. Add more technical and soft skills." });
    }

    const actionVerbs = ["developed", "led", "managed", "created"];
    const hasActionVerbs = actionVerbs.some(v => data.rawText.toLowerCase().includes(v));
    if (!hasActionVerbs) {
        suggestions.push({ type: "improvement", text: "Use strong action verbs like 'Developed', 'Led', or 'Managed' to describe your experience." });
    }

    return suggestions;
};
