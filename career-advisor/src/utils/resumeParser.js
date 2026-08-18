export const extractTextFromPDF = async (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const typedarray = new Uint8Array(event.target.result);
                // Assume pdfjsLib is loaded globally via CDN in App.jsx
                if (!window.pdfjsLib) {
                    reject(new Error("PDF.js library not loaded"));
                    return;
                }
                const pdf = await window.pdfjsLib.getDocument(typedarray).promise;
                let fullText = "";

                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    const pageText = textContent.items.map((item) => item.str).join(" ");
                    fullText += pageText + " ";
                }
                resolve(fullText);
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = (error) => reject(error);
        reader.readAsArrayBuffer(file);
    });
};

export const parseResumeData = (text) => {
    const lowerText = text.toLowerCase();

    // Skill Dictionary
    const skillKeywords = [
        "javascript", "python", "java", "c++", "react", "node.js", "angular", "vue",
        "html", "css", "sql", "mongodb", "aws", "docker", "kubernetes", "git",
        "machine learning", "data analysis", "communication", "leadership", "teamwork",
        "problem solving", "agile", "scrum", "figma", "photoshop", "typescript", "redux",
        "graphql", "rest api", "firebase", "flutter", "swift", "kotlin"
    ];

    // Extract Skills
    const extractedSkills = skillKeywords.filter(skill => lowerText.includes(skill));

    // Simple Section Detection (Heuristic)
    const hasEducation = /education|university|college|degree|bachelor|master/i.test(text);
    const hasExperience = /experience|work|employment|internship/i.test(text);
    const hasProjects = /project|portfolio/i.test(text);
    const hasCertifications = /certification|certificate|licensed/i.test(text);
    const hasAchievements = /achievement|award|honor/i.test(text);

    // Extract Emails
    const emailMatch = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi);
    const email = emailMatch ? emailMatch[0] : null;

    // Extract Phone (Simple Regex)
    const phoneMatch = text.match(/(\+\d{1,3}[- ]?)?\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}/);
    const phone = phoneMatch ? phoneMatch[0] : null;

    return {
        rawText: text,
        skills: extractedSkills,
        contact: { email, phone },
        sections: {
            education: hasEducation,
            experience: hasExperience,
            projects: hasProjects,
            certifications: hasCertifications,
            achievements: hasAchievements
        }
    };
};
