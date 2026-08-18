export const CAREER_STAGES = [
    "School Student (10th/12th)",
    "1st Year College",
    "2nd Year College",
    "3rd Year College",
    "Final Year College",
    "Post Graduate",
    "Working Professional"
];

export const CAREER_GOALS = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Android Developer",
    "iOS Developer",
    "Data Scientist",
    "AI/ML Engineer",
    "Cloud Engineer",
    "Cybersecurity Analyst",
    "UI/UX Designer",
    "Digital Marketer",
    "Product Manager",
    "Game Developer",
    "Web3 Developer"
];

export const STRENGTHS = [
    "Problem Solving",
    "Creativity",
    "Maths",
    "Communication",
    "Leadership",
    "Logic",
    "Research"
];

export const TIME_OPTIONS = [
    { label: "1 hour/day", value: 1 },
    { label: "2 hours/day", value: 2 },
    { label: "3 hours/day", value: 3 },
    { label: "Weekend-only", value: 0.5 }
];

export const careerData = {
    "Frontend Developer": {
        requiredSkills: [
            { name: "HTML", priority: "High", category: "Fundamentals", hours: 10 },
            { name: "CSS", priority: "High", category: "Fundamentals", hours: 15 },
            { name: "JavaScript", priority: "High", category: "Core", hours: 30 },
            { name: "React", priority: "High", category: "Framework", hours: 25 },
            { name: "Git", priority: "Medium", category: "Tools", hours: 8 },
            { name: "Tailwind CSS", priority: "Medium", category: "Styling", hours: 10 },
            { name: "Redux", priority: "Medium", category: "State Management", hours: 12 },
            { name: "TypeScript", priority: "Low", category: "Advanced", hours: 15 },
            { name: "Next.js", priority: "Low", category: "Framework", hours: 20 }
        ],
        weeklyPlan: [
            {
                week: "Week 1-2",
                title: "HTML & CSS Foundations",
                concepts: ["Semantic HTML", "CSS Flexbox", "CSS Grid", "Responsive Design"],
                tasks: ["Build 3 static pages", "Clone a landing page", "Learn CSS animations"],
                projects: [
                    { title: "Personal Portfolio", level: "Beginner", desc: "Static HTML/CSS portfolio", hours: 8 },
                    { title: "Restaurant Menu", level: "Beginner", desc: "Responsive menu page", hours: 6 }
                ],
                resources: {
                    docs: ["https://developer.mozilla.org/en-US/docs/Web/HTML", "https://web.dev/learn/css/"],
                    videos: ["HTML Crash Course", "CSS Flexbox Tutorial"],
                    courses: ["freeCodeCamp Responsive Web Design"]
                },
                mistakes: ["Don't skip semantic HTML", "Avoid inline styles"],
                tips: ["Practice daily", "Build real projects"]
            },
            {
                week: "Week 3-4",
                title: "JavaScript Fundamentals",
                concepts: ["ES6 Syntax", "DOM Manipulation", "Events", "Async/Await"],
                tasks: ["Build 5 mini projects", "Solve 20 JS problems", "Learn debugging"],
                projects: [
                    { title: "Calculator", level: "Beginner", desc: "Basic calculator with JS", hours: 6 },
                    { title: "To-Do List", level: "Intermediate", desc: "CRUD with localStorage", hours: 10 },
                    { title: "Weather App", level: "Intermediate", desc: "API integration", hours: 12 }
                ],
                resources: {
                    docs: ["https://javascript.info", "https://eloquentjavascript.net/"],
                    videos: ["Namaste JavaScript", "JavaScript Full Course"],
                    courses: ["JavaScript30 by Wes Bos"]
                },
                mistakes: ["Don't memorize, understand", "Avoid callback hell"],
                tips: ["Practice async concepts", "Learn error handling"]
            },
            {
                week: "Week 5-6",
                title: "React Mastery",
                concepts: ["Components", "Props & State", "Hooks", "Context API", "React Router"],
                tasks: ["Build 3 React apps", "Learn component lifecycle", "Master hooks"],
                projects: [
                    { title: "Movie App", level: "Intermediate", desc: "TMDB API integration", hours: 15 },
                    { title: "E-commerce UI", level: "Advanced", desc: "Shopping cart with context", hours: 20 }
                ],
                resources: {
                    docs: ["https://react.dev", "https://react.gg/"],
                    videos: ["React JS Full Course", "React Hooks Tutorial"],
                    courses: ["Epic React by Kent C. Dodds"]
                },
                mistakes: ["Don't mutate state", "Avoid prop drilling"],
                tips: ["Think in components", "Use React DevTools"]
            },
            {
                week: "Week 7",
                title: "Tools & Deployment",
                concepts: ["Git & GitHub", "npm/yarn", "Vite/Webpack", "Vercel/Netlify"],
                tasks: ["Create GitHub profile", "Deploy 3 projects", "Learn Git workflow"],
                projects: [
                    { title: "Portfolio Website", level: "Advanced", desc: "Deploy your work", hours: 12 }
                ],
                resources: {
                    docs: ["https://git-scm.com/doc", "https://docs.github.com/"],
                    videos: ["Git & GitHub Crash Course"],
                    courses: ["Git for Professionals"]
                },
                mistakes: ["Don't commit node_modules", "Write clear commit messages"],
                tips: ["Use branches", "Learn Git commands"]
            },
            {
                week: "Week 8",
                title: "Capstone Project",
                concepts: ["Full Stack Integration", "Best Practices", "Code Review"],
                tasks: ["Build complete application", "Write documentation", "Deploy to production"],
                projects: [
                    { title: "Social Media Dashboard", level: "Advanced", desc: "Full-featured React app", hours: 30 }
                ],
                resources: {
                    docs: ["React Best Practices", "Web Performance"],
                    videos: ["Building Production Apps"],
                    courses: ["Advanced React Patterns"]
                },
                mistakes: ["Don't skip testing", "Avoid over-engineering"],
                tips: ["Focus on UX", "Optimize performance"]
            }
        ],
        projects: {
            beginner: [
                { title: "Calculator", desc: "Basic calculator", hours: 6, skills: ["HTML", "CSS", "JavaScript"] },
                { title: "Notes App", desc: "Simple note-taking", hours: 8, skills: ["JavaScript", "localStorage"] },
                { title: "Stopwatch", desc: "Timer application", hours: 5, skills: ["JavaScript", "DOM"] }
            ],
            intermediate: [
                { title: "Expense Tracker", desc: "Track expenses", hours: 12, skills: ["React", "State Management"] },
                { title: "Weather App", desc: "Weather forecast", hours: 10, skills: ["React", "API", "Async"] },
                { title: "To-Do App", desc: "Task management", hours: 10, skills: ["React", "CRUD"] }
            ],
            advanced: [
                { title: "Portfolio", desc: "Professional portfolio", hours: 20, skills: ["React", "Animations", "Responsive"] },
                { title: "Movie App", desc: "TMDB integration", hours: 18, skills: ["React", "API", "Routing"] },
                { title: "E-commerce UI", desc: "Shopping interface", hours: 25, skills: ["React", "Context", "Redux"] }
            ]
        }
    },
    "Backend Developer": {
        requiredSkills: [
            { name: "Node.js", priority: "High", category: "Runtime", hours: 25 },
            { name: "Express.js", priority: "High", category: "Framework", hours: 20 },
            { name: "MongoDB", priority: "High", category: "Database", hours: 18 },
            { name: "SQL", priority: "High", category: "Database", hours: 15 },
            { name: "REST APIs", priority: "High", category: "Core", hours: 15 },
            { name: "Authentication", priority: "Medium", category: "Security", hours: 12 },
            { name: "Docker", priority: "Medium", category: "DevOps", hours: 10 },
            { name: "AWS", priority: "Low", category: "Cloud", hours: 20 }
        ],
        weeklyPlan: [
            {
                week: "Week 1-2",
                title: "Node.js Fundamentals",
                concepts: ["Node.js Basics", "npm", "File System", "Modules"],
                tasks: ["Build CLI tools", "Learn async patterns"],
                projects: [
                    { title: "File Manager", level: "Beginner", desc: "CLI file operations", hours: 8 }
                ]
            }
        ],
        projects: {
            beginner: [
                { title: "REST API", desc: "Basic CRUD API", hours: 10, skills: ["Node.js", "Express"] }
            ],
            intermediate: [
                { title: "Blog API", desc: "Full blog backend", hours: 15, skills: ["Node.js", "MongoDB", "Auth"] }
            ],
            advanced: [
                { title: "E-commerce Backend", desc: "Complete backend", hours: 30, skills: ["Node.js", "SQL", "Redis"] }
            ]
        }
    },
    "Data Scientist": {
        requiredSkills: [
            { name: "Python", priority: "High", category: "Language", hours: 30 },
            { name: "SQL", priority: "High", category: "Database", hours: 15 },
            { name: "Pandas", priority: "High", category: "Analysis", hours: 20 },
            { name: "NumPy", priority: "High", category: "Analysis", hours: 15 },
            { name: "Machine Learning", priority: "High", category: "Core", hours: 35 },
            { name: "Data Visualization", priority: "Medium", category: "Analysis", hours: 12 },
            { name: "Statistics", priority: "Medium", category: "Math", hours: 20 },
            { name: "Deep Learning", priority: "Low", category: "Advanced", hours: 40 }
        ],
        weeklyPlan: [],
        projects: {
            beginner: [
                { title: "Data Analysis", desc: "Exploratory analysis", hours: 10, skills: ["Python", "Pandas"] }
            ],
            intermediate: [
                { title: "Prediction Model", desc: "ML regression", hours: 20, skills: ["Python", "scikit-learn"] }
            ],
            advanced: [
                { title: "Image Classifier", desc: "Deep learning", hours: 35, skills: ["Python", "TensorFlow"] }
            ]
        }
    }
};
