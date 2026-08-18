import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './LandingPage';
import SplashScreen from './components/SplashScreen';
import MockInterview from './components/MockInterview';
import Layout from './components/Layout';
import RoadmapView from './components/RoadmapView';
import RoadmapInput from './components/RoadmapInput';
import SkillGapView from './components/SkillGapView';
import ProjectBuilder from './components/ProjectBuilder';
import ResumeBuilder from './components/ResumeBuilder';
import ResumeOptimizer from './components/ResumeOptimizer';
import ProfilePage from './components/ProfilePage';
import ResumeAnalyzer from './components/ResumeAnalyzer/ResumeAnalyzer';
import SkillDemandDashboard from './components/SkillDemandDashboard';
import { generateRoadmap, calculateSkillGap, generateRoadmapFromGap } from './utils/roadmapGenerator';

const translations = {
    en: {
        appName: "Career Advisor",
        roadmap: "Roadmap",
        chat: "Chat",
        profile: "Profile",
        skillGap: "Skill Gap",
        insights: "Insights",
        homeTitle: "Unlock Your Professional Future",
        homeSubtitle: "Stop guessing. Start growing. Our AI-powered advisor analyzes your unique skills and experience to find the best career paths for you and creates a personalized roadmap to help you get there.",
        getStarted: "Get Started",
        feature1Title: "AI-Powered Analysis",
        feature1Desc: "Our AI understands the context of your skills and experience.",
        feature2Title: "Personalized Paths",
        feature2Desc: "Discover career opportunities tailored to your profile.",
        feature3Title: "Actionable Roadmaps",
        feature3Desc: "Get clear, step-by-step guidance to achieve your goals.",
        feature4Title: "Learning Resources",
        feature4Desc: "Get links to courses and tutorials for your specific skill gaps.",
        loadingText: "AI Advisor is analyzing...",
        roadmapTitle: "Your Personalized Skill Roadmap",
        roadmapSubtitle: "Based on your profile, here are the key skills to focus on for your recommended career path.",
        recommendationsTitle: "Recommendations",
        topMatch: "TOP MATCH",
        analyzeToStart: "Analyze Your Profile to Get Started",
        chatGreeting: "Hi there! I'm your AI career mentor. Your chat history is saved to your account.",
        chatPlaceholder: "Ask me anything...",
        profileTitle: "Your Profile",
        name: "Name",
        namePlaceholder: "",
        skills: "Current Skills",
        skillsPlaceholder: "",
        interests: "Interests",
        interestsPlaceholder: "",
        careerGoals: "Career Goals",
        careerGoalsPlaceholder: "",
        analyzeButton: "Analyze & Generate Roadmap",
        uploadResume: "Upload Resume to Analyze",
        uploadButton: "Upload Resume PDF",
        readingPdf: "Reading PDF...",
        file: "File",
        or: "OR",
        pdfError: "Could not read text from this PDF.",
        fileReadError: "There was an error reading the file.",
        uploadPdfError: "Please upload a PDF file.",
        pdfLoadingError: "PDF reader is loading, please wait a few seconds.",
        skillGapTitle: "Skill Gap Finder",
        desiredCareer: "Desired Career",
        desiredCareerPlaceholder: "",
        findSkillGap: "Find Skill Gap",
        yourSkills: "Your Skills",
        requiredSkills: "Required Skills",
        missingSkills: "Missing Skills",
        insightsTitle: "Job Market Insights",
        careerTitle: "Career Title",
        careerTitlePlaceholder: "",
        getInsights: "Get Insights",
        avgSalary: "Average Salary (India)",
        demand: "Current Demand",
        topCompanies: "Top Hiring Companies",
        learningResource: "Learning Resource",
        backToHome: "Back to Home",
        analysisError: "Sorry, there was an error analyzing your profile. Please try again.",
        chatError: "Sorry, I couldn't process that request."
    },
    hi: {
        appName: "करियर सलाहकार",
        roadmap: "रोडमैप",
        chat: "चैट",
        profile: "प्रोफ़ाइल",
        skillGap: "कौशल अंतर",
        insights: "अंतर्दृष्टि",
        homeTitle: "अपने पेशेवर भविष्य को अनलॉक करें",
        homeSubtitle: "अनुमान लगाना बंद करें। बढ़ना शुरू करें। हमारा AI-संचालित सलाहकार आपके लिए सर्वोत्तम करियर पथ खोजने के लिए आपके अद्वितीय कौशल और अनुभव का विश्लेषण करता है और आपको वहां पहुंचने में मदद करने के लिए एक व्यक्तिगत रोडमैप बनाता है।",
        getStarted: "शुरू करें",
        feature1Title: "AI-संचालित विश्लेषण",
        feature1Desc: "हमारा AI आपके कौशल और अनुभव के संदर्भ को समझता है।",
        feature2Title: "व्यक्तिगत पथ",
        feature2Desc: "आपकी प्रोफ़ाइल के अनुरूप करियर के अवसर खोजें।",
        feature3Title: "कार्रवाई योग्य रोडमैप",
        feature3Desc: "अपने लक्ष्यों को प्राप्त करने के लिए स्पष्ट, चरण-दर-चरण मार्गदर्शन प्राप्त करें।",
        feature4Title: "शिक्षण संसाधन",
        feature4Desc: "अपने विशिष्ट कौशल अंतराल के लिए पाठ्यक्रम और ट्यूटोरियल के लिंक प्राप्त करें।",
        loadingText: "AI सलाहकार विश्लेषण कर रहा है...",
        roadmapTitle: "आपका व्यक्तिगत कौशल रोडमैप",
        roadmapSubtitle: "आपकी प्रोफ़ाइल के आधार पर, आपके अनुशंसित करियर पथ के लिए ध्यान केंद्रित करने के लिए यहां प्रमुख कौशल दिए गए हैं।",
        recommendationsTitle: "सिफारिशें",
        topMatch: "शीर्ष मिलान",
        analyzeToStart: "अपनी प्रोफ़ाइल का विश्लेषण करें",
        chatGreeting: "नमस्ते! मैं आपका AI करियर मेंटर हूँ। आपकी चैट हिस्ट्री आपके अकाउंट में सेव हो जाती है।",
        chatPlaceholder: "मुझसे कुछ भी पूछें...",
        profileTitle: "आपकी प्रोफ़ाइल",
        name: "नाम",
        namePlaceholder: "उदा., हर्ष कुमार मिश्रा",
        skills: "वर्तमान कौशल",
        skillsPlaceholder: "",
        interests: "रुचियाँ",
        interestsPlaceholder: "",
        careerGoals: "करियर लक्ष्य",
        careerGoalsPlaceholder: "",
        analyzeButton: "विश्लेषण और रोडमैप बनाएं",
        uploadResume: "विश्लेषण के लिए बायोडाटा अपलोड करें",
        uploadButton: "बायोडाटा PDF अपलोड करें",
        readingPdf: "PDF पढ़ रहा है...",
        file: "फ़ाइल",
        or: "या",
        pdfError: "इस PDF से टेक्स्ट नहीं पढ़ा जा सका।",
        fileReadError: "फ़ाइल पढ़ने में एक त्रुटि हुई।",
        uploadPdfError: "कृपया एक PDF फ़ाइल अपलोड करें।",
        pdfLoadingError: "PDF रीडर अभी लोड हो रहा है, कृपया कुछ सेकंड प्रतीक्षा करें।",
        skillGapTitle: "कौशल अंतर खोजक",
        desiredCareer: "वांछित करियर",
        desiredCareerPlaceholder: "",
        findSkillGap: "कौशल अंतर खोजें",
        yourSkills: "आपके कौशल",
        requiredSkills: "आवश्यक कौशल",
        missingSkills: "आवश्यक कौशल जो आपके पास नहीं हैं",
        insightsTitle: "नौकरी बाजार अंतर्दृष्टि",
        careerTitle: "करियर शीर्षक",
        careerTitlePlaceholder: "",
        getInsights: "अंतर्दृष्टि प्राप्त करें",
        avgSalary: "औसत वेतन (भारत)",
        demand: "वर्तमान मांग",
        topCompanies: "शीर्ष भर्ती कंपनियां",
        learningResource: "शिक्षण संसाधन",
        backToHome: "होम पर वापस जाएं",
        analysisError: "क्षमा करें, आपकी प्रोफ़ाइल का विश्लेषण करते समय एक त्रुटि हुई।",
        chatError: "क्षमा करें, मैं उस अनुरोध को संसाधित नहीं कर सका।"
    }
};

const LoadingSpinner = ({ text }) => (
    <div className="flex flex-col items-center justify-center p-8 text-center h-full" style={{ color: '#64748B' }}>
        <svg className="animate-spin h-10 w-10 mb-4" style={{ color: '#0891B2' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
        <p className="text-lg">{text}</p>
    </div>
);

const FormInput = ({ label, name, value, onChange, placeholder, type = "text" }) => (
    <div>
        <label className="block mb-1.5 text-sm font-medium" style={{ color: '#0891B2' }}>{label}</label>
        {type === "textarea" ? (
            <textarea
                name={name}
                rows="3"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full p-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-500 transition duration-200 text-slate-900 placeholder-slate-400"
            />
        ) : (
            <input
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full p-3 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-500 transition duration-200 text-slate-900 placeholder-slate-400"
            />
        )}
    </div>
);

export default function App() {
    const [showSplash, setShowSplash] = useState(true);
    const [view, setView] = useState('landing');
    const [language, setLanguage] = useState('en');
    const [userProfile, setUserProfile] = useState({
        name: '',
        skills: [],
        interests: '',
        goals: '',
        bio: '',
        phone: '',
        location: '',
        education: [],
        experience: [],
        photoURL: ''
    });
    const [analysisResult, setAnalysisResult] = useState(null);
    const [chatMessages, setChatMessages] = useState([]);
    const [userChatInput, setUserChatInput] = useState('');
    const [isChatLoading, setIsChatLoading] = useState(false);

    const [desiredCareer, setDesiredCareer] = useState('');
    const [skillGapResult, setSkillGapResult] = useState(null);
    const [insightsCareer, setInsightsCareer] = useState('');
    const [marketInsights, setMarketInsights] = useState(null);
    const [error, setError] = useState('');

    const [db, setDb] = useState(null);
    const [auth, setAuth] = useState(null);
    const [userId, setUserId] = useState(null);
    const [isAuthReady, setIsAuthReady] = useState(false);

    const chatEndRef = useRef(null);
    const t = translations[language];
    const BACKEND_URL = 'http://localhost:3001';

    // ... Firebase and PDF.js effects (same as before) ...
    useEffect(() => {
        const checkFirebaseReady = setInterval(() => {
            if (window.firebase) {
                clearInterval(checkFirebaseReady);
                try {
                    const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {
                        apiKey: "YOUR_FIREBASE_API_KEY",
                        authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
                        projectId: "YOUR_FIREBASE_PROJECT_ID"
                    };
                    if (!window.firebase.apps.length) {
                        const app = window.firebase.initializeApp(firebaseConfig);
                        setDb(window.firebase.firestore(app));
                        const firebaseAuth = window.firebase.auth(app);
                        setAuth(firebaseAuth);
                        firebaseAuth.onAuthStateChanged(async (user) => {
                            if (user) { setUserId(user.uid); setIsAuthReady(true); }
                            else {
                                const authToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
                                if (authToken) await firebaseAuth.signInWithCustomToken(authToken);
                                else await firebaseAuth.signInAnonymously();
                            }
                        });
                    } else {
                        const app = window.firebase.app();
                        setDb(window.firebase.firestore(app));
                        const firebaseAuth = window.firebase.auth(app);
                        setAuth(firebaseAuth);
                        if (firebaseAuth.currentUser) { setUserId(firebaseAuth.currentUser.uid); setIsAuthReady(true); }
                    }
                } catch (e) { console.error("Firebase initialization error:", e); }
            }
        }, 100);
    }, []);

    // Fetch User Profile from Firebase
    useEffect(() => {
        if (isAuthReady && db && userId) {
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
            const userDocRef = db.collection('artifacts').doc(appId).collection('users').doc(userId);

            userDocRef.get().then((doc) => {
                if (doc.exists) {
                    const data = doc.data();
                    // Merge with default state to ensure all fields exist
                    setUserProfile(prev => ({ ...prev, ...data }));
                }
            }).catch(error => console.error("Error fetching profile:", error));
        }
    }, [isAuthReady, db, userId]);

    const handleSaveProfile = async () => {
        if (!db || !userId) return;
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
        const userDocRef = db.collection('artifacts').doc(appId).collection('users').doc(userId);

        try {
            await userDocRef.set(userProfile, { merge: true });
            alert("Profile saved successfully!");
        } catch (error) {
            console.error("Error saving profile:", error);
            alert("Failed to save profile.");
        }
    };



    useEffect(() => {
        if (isAuthReady && db) {
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
            const chatCollectionPath = `/artifacts/${appId}/users/${userId}/chatHistory`;
            const unsubscribe = db.collection(chatCollectionPath).orderBy('createdAt').onSnapshot((querySnapshot) => {
                const messages = [];
                if (querySnapshot.empty) messages.push({ sender: 'ai', text: t.chatGreeting, id: 'init' });
                else querySnapshot.forEach((doc) => messages.push({ id: doc.id, ...doc.data() }));
                setChatMessages(messages);
            });
            return () => unsubscribe();
        }
    }, [isAuthReady, db, userId, t.chatGreeting]);

    useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMessages]);

    const handleProfileChange = (e) => setUserProfile({ ...userProfile, [e.target.name]: e.target.value });



    const handleAnalysis = async (skillsToAnalyze = userProfile.skills) => {
        setView('loading');
        try {
            const response = await fetch(`${BACKEND_URL}/analyze-profile`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ profileText: skillsToAnalyze })
            });
            if (!response.ok) throw new Error("Failed to analyze profile");
            const data = await response.json();
            setAnalysisResult(data);
            setView('roadmap');
        } catch (apiError) {
            // Fallback to simulation
            console.warn("Backend failed, using simulation data:", apiError);
            handleSimulateRoadmap();
        }
    };

    const handleSimulateRoadmap = () => {
        const mockRoadmaps = [
            {
                role: "Frontend Developer",
                totalWeeks: 12,
                milestones: [
                    {
                        week: "Week 1-2",
                        title: "The Foundation",
                        icon: "🏗️",
                        tasks: [
                            {
                                id: "fe-1",
                                title: "HTML5 & Semantic Web",
                                description: "Master the structure of the web. Learn semantic tags, accessibility (a11y), and SEO best practices.",
                                difficulty: "Beginner",
                                time: "10 Hours",
                                resources: [
                                    { type: "doc", title: "MDN Web Docs - HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
                                    { type: "video", title: "HTML Crash Course", url: "https://www.youtube.com" }
                                ],
                                projects: [
                                    { title: "Personal Portfolio", level: "Beginner", desc: "Build a static portfolio site using only HTML." }
                                ]
                            },
                            {
                                id: "fe-2",
                                title: "CSS3 & Modern Layouts",
                                description: "Learn styling, Flexbox, Grid, and responsive design principles.",
                                difficulty: "Intermediate",
                                time: "20 Hours",
                                resources: [
                                    { type: "doc", title: "CSS Tricks - Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
                                    { type: "course", title: "Advanced CSS and Sass", url: "https://udemy.com" }
                                ],
                                projects: [
                                    { title: "Landing Page Clone", level: "Intermediate", desc: "Clone the Netflix or Spotify landing page." }
                                ]
                            }
                        ]
                    },
                    {
                        week: "Week 3-6",
                        title: "JavaScript Mastery",
                        icon: "⚡",
                        tasks: [
                            {
                                id: "fe-3",
                                title: "ES6+ Syntax & DOM",
                                description: "Understand variables, functions, loops, DOM manipulation, and events.",
                                difficulty: "Intermediate",
                                time: "30 Hours",
                                resources: [
                                    { type: "doc", title: "JavaScript.info", url: "https://javascript.info" }
                                ],
                                projects: [
                                    { title: "To-Do List App", level: "Intermediate", desc: "Create a dynamic to-do list with local storage." }
                                ]
                            },
                            {
                                id: "fe-4",
                                title: "Async JS & APIs",
                                description: "Learn Promises, Async/Await, and fetching data from APIs.",
                                difficulty: "Advanced",
                                time: "15 Hours",
                                resources: [
                                    { type: "video", title: "Async JS Crash Course", url: "https://youtube.com" }
                                ],
                                projects: [
                                    { title: "Weather App", level: "Advanced", desc: "Fetch weather data from an API and display it." }
                                ]
                            }
                        ]
                    },
                    {
                        week: "Week 7-12",
                        title: "Modern Frameworks",
                        icon: "⚛️",
                        tasks: [
                            {
                                id: "fe-5",
                                title: "React.js Fundamentals",
                                description: "Components, Props, State, Hooks, and Context API.",
                                difficulty: "Advanced",
                                time: "40 Hours",
                                resources: [
                                    { type: "doc", title: "React Official Docs", url: "https://react.dev" }
                                ],
                                projects: [
                                    { title: "E-commerce Dashboard", level: "Advanced", desc: "Build a full shopping cart with state management." }
                                ]
                            }
                        ]
                    }
                ],
                suggestedPaths: [
                    { title: "UI/UX Specialist", reason: "Focuses on design systems and user interaction." },
                    { title: "Full Stack Developer", reason: "Extends frontend skills to backend with Node.js." }
                ]
            }
        ];

        const randomRoadmap = mockRoadmaps[0]; // For demo, just use the detailed Frontend one

        setTimeout(() => {
            setAnalysisResult(randomRoadmap);
            setView('roadmap');
        }, 1500);
    };

    const handleSkillGapAnalysis = async () => {
        if (!desiredCareer) return;
        setView('loading');

        // Use local logic engine first for instant results
        const result = calculateSkillGap(userProfile.skills, desiredCareer);

        setTimeout(() => {
            if (result) {
                setSkillGapResult(result);
                setView('skillgap');
            } else {
                // Fallback to simulation if career not in database
                handleSimulateSkillGap();
            }
        }, 1000);
    };

    const handleGenerateRoadmapFromGap = () => {
        if (!skillGapResult) return;
        setView('loading');

        const roadmap = generateRoadmapFromGap(skillGapResult);

        setTimeout(() => {
            setAnalysisResult(roadmap);
            setView('roadmap');
        }, 1000);
    };

    const handleSimulateSkillGap = () => {
        const mockDatasets = [
            {
                currentSkills: ["HTML", "CSS", "JavaScript"],
                requiredSkills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
                missingSkills: [
                    { skill: "React", resource: { title: "React - The Complete Guide", url: "https://react.dev" } },
                    { skill: "TypeScript", resource: { title: "TypeScript Documentation", url: "https://www.typescriptlang.org" } },
                    { skill: "Tailwind CSS", resource: { title: "Tailwind CSS Labs", url: "https://tailwindcss.com" } }
                ]
            },
            {
                currentSkills: ["Python", "SQL"],
                requiredSkills: ["Python", "SQL", "Pandas", "Scikit-learn", "TensorFlow"],
                missingSkills: [
                    { skill: "Pandas", resource: { title: "Pandas User Guide", url: "https://pandas.pydata.org" } },
                    { skill: "Scikit-learn", resource: { title: "Machine Learning in Python", url: "https://scikit-learn.org" } },
                    { skill: "TensorFlow", resource: { title: "TensorFlow Tutorials", url: "https://www.tensorflow.org" } }
                ]
            },
            {
                currentSkills: ["Java", "Git"],
                requiredSkills: ["Java", "Git", "Spring Boot", "Docker", "Kubernetes"],
                missingSkills: [
                    { skill: "Spring Boot", resource: { title: "Spring Boot Guide", url: "https://spring.io/guides" } },
                    { skill: "Docker", resource: { title: "Docker for Beginners", url: "https://www.docker.com" } },
                    { skill: "Kubernetes", resource: { title: "Kubernetes Basics", url: "https://kubernetes.io" } }
                ]
            }
        ];

        // Pick a random dataset
        const randomData = mockDatasets[Math.floor(Math.random() * mockDatasets.length)];

        // Simulate network delay
        setTimeout(() => {
            setSkillGapResult(randomData);
            setView('skillgap');
        }, 1500);
    };

    const handleMarketInsights = async () => {
        setView('loading');
        try {
            const response = await fetch(`${BACKEND_URL}/market-insights`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ careerTitle: insightsCareer })
            });
            if (!response.ok) throw new Error("Failed to get market insights");
            const data = await response.json();
            setMarketInsights(data);
            setView('insights');
        } catch (apiError) {
            console.warn("Backend market insights endpoint unavailable, using mock data:", apiError);
            setTimeout(() => {
                setMarketInsights({
                    averageSalary: "₹12,00,000 - ₹24,00,000 / year",
                    demand: "High",
                    topCompanies: ["Google", "Microsoft", "Amazon", "Flipkart", "Swiggy"]
                });
                setView('insights');
            }, 800);
        }
    };

    const handleChatSubmit = async (e) => {
        e.preventDefault();
        if (!userChatInput.trim() || isChatLoading) return;
        const userMessage = { sender: 'user', text: userChatInput, id: Date.now() };
        setChatMessages(prev => [...prev, userMessage]);
        const currentChatInput = userChatInput;
        setUserChatInput('');
        setIsChatLoading(true);
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
        const chatCollectionPath = `/artifacts/${appId}/users/${userId}/chatHistory`;
        try {
            if (db && userId) {
                try { await db.collection(chatCollectionPath).add({ ...userMessage, createdAt: window.firebase.firestore.FieldValue.serverTimestamp() }); } catch(err){}
            }
            const chatHistoryForApi = [...chatMessages, { sender: 'user', text: currentChatInput }].map(({ sender, text }) => ({ sender, text }));
            const response = await fetch(`${BACKEND_URL}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ history: chatHistoryForApi, userProfile })
            });
            if (!response.ok) throw new Error("Failed to get chat response");
            const data = await response.json();
            const aiMessage = { sender: 'ai', text: data.text, id: Date.now() + 1 };
            if (db && userId) {
                try { await db.collection(chatCollectionPath).add({ ...aiMessage, createdAt: window.firebase.firestore.FieldValue.serverTimestamp() }); } catch(err){}
            }
            setChatMessages(prev => [...prev, aiMessage]);
        } catch (apiError) {
            console.warn("Chat backend unavailable, using hardcoded response:", apiError);
            setTimeout(() => {
                let replyText = "I'm your AI career mentor! Based on your profile and target goals, I recommend focusing on building hands-on projects and mastering core fundamentals.";
                const inputLower = currentChatInput.toLowerCase();
                if (inputLower.includes("resume") || inputLower.includes("cv")) {
                    replyText = "To strengthen your resume: highlight 2-3 technical projects with GitHub links, quantify impact with metrics, and align keywords with job descriptions for ATS filters.";
                } else if (inputLower.includes("interview")) {
                    replyText = "For tech interviews: review core data structures and algorithms, system design principles, and practice describing past challenges using the STAR framework.";
                } else if (inputLower.includes("roadmap") || inputLower.includes("learn")) {
                    replyText = "Following a structured roadmap is key! Spend 60% of your time building real-world projects and 40% mastering core theoretical concepts.";
                }
                const aiMessage = { sender: 'ai', text: replyText, id: Date.now() + 1 };
                setChatMessages(prev => [...prev, aiMessage]);
            }, 800);
        } finally { setIsChatLoading(false); }
    };

    // --- Render Logic ---

    // Default to 'roadmap' if 'home' is selected, as 'home' is now the internal dashboard entry
    const currentView = view === 'home' ? 'roadmap' : view;

    const renderContent = () => {
        switch (currentView) {
            case 'loading':
                return <LoadingSpinner text={t.loadingText} />;
            case 'roadmap':
                if (!analysisResult) return (
                    <RoadmapInput
                        onGenerate={(formData) => {
                            const roadmap = generateRoadmap(formData);
                            setAnalysisResult(roadmap);
                        }}
                        setView={setView}
                    />
                );
                return <RoadmapView roadmapData={analysisResult} setView={setView} t={t} />;

            case 'skillgap':
                return (
                    <SkillGapView
                        skillGapResult={skillGapResult}
                        userProfile={userProfile}
                        desiredCareer={desiredCareer}
                        setDesiredCareer={setDesiredCareer}
                        handleSkillGapAnalysis={handleSkillGapAnalysis}
                        onGenerateRoadmap={handleGenerateRoadmapFromGap}
                        onSimulate={handleSimulateSkillGap}
                        setView={setView}
                        t={t}
                    />
                );

            case 'projectBuilder':
                return <ProjectBuilder setView={setView} />;

            case 'resumeBuilder':
                return <ResumeBuilder userProfile={userProfile} setView={setView} />;

            case 'insights':
                return (
                    <div className="animate-fade-in max-w-4xl mx-auto">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                            <h2 className="text-2xl font-bold mb-6" style={{ color: '#0F172A' }}>{t.insightsTitle}</h2>
                            <div className="flex gap-4 mb-8">
                                <input name="insightsCareer" type="text" value={insightsCareer} onChange={(e) => setInsightsCareer(e.target.value)} placeholder={t.careerTitlePlaceholder} className="flex-1 p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" />
                                <button onClick={handleMarketInsights} className="px-8 text-white font-bold rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-1" style={{ background: '#0891B2' }}>{t.getInsights}</button>
                            </div>

                            {marketInsights && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                                        <h3 className="text-sm uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>{t.avgSalary}</h3>
                                        <p className="text-3xl font-bold" style={{ color: '#0891B2' }}>{marketInsights.averageSalary}</p>
                                    </div>
                                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                                        <h3 className="text-sm uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>{t.demand}</h3>
                                        <p className="text-3xl font-bold" style={{ color: '#F97316' }}>{marketInsights.demand}</p>
                                    </div>
                                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                                        <h3 className="text-sm uppercase tracking-wider mb-2" style={{ color: '#64748B' }}>{t.topCompanies}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {marketInsights.topCompanies.map(c => <span key={c} className="text-xs font-bold px-3 py-1 rounded-full border" style={{ background: 'rgba(8,145,178,0.08)', color: '#0891B2', borderColor: 'rgba(8,145,178,0.2)' }}>{c}</span>)}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                );

            case 'chat':
                return (
                    <div className="animate-fade-in max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
                        <div className="flex-1 bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden flex flex-col">
                            <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ background: '#F9FAFB' }}>
                                {chatMessages.map((msg, index) => (
                                    <div key={msg.id || index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] px-6 py-3 rounded-2xl ${msg.sender === 'user' ? 'text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`} style={msg.sender === 'user' ? { background: '#0891B2' } : {}}>
                                            <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                                        </div>
                                    </div>
                                ))}
                                {isChatLoading && (
                                    <div className="flex justify-start">
                                        <div className="bg-slate-100 px-6 py-3 rounded-2xl rounded-tl-none flex gap-2 items-center">
                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>
                            <div className="p-4 bg-white border-t border-slate-200">
                                <form onSubmit={handleChatSubmit} className="flex gap-4">
                                    <input type="text" value={userChatInput} onChange={(e) => setUserChatInput(e.target.value)} placeholder={t.chatPlaceholder} className="flex-1 p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" />
                                    <button type="submit" disabled={isChatLoading || !isAuthReady} className="text-white p-4 rounded-xl disabled:opacity-50 transition-colors" style={{ background: '#0891B2' }}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                );

            case 'mockInterview':
                return <MockInterview userProfile={userProfile} BACKEND_URL={BACKEND_URL} onBack={() => setView('home')} />;

            case 'resumeOptimizer':
                return <ResumeOptimizer BACKEND_URL={BACKEND_URL} />;

            case 'profile':
                return (
                    <ProfilePage
                        userProfile={userProfile}
                        setUserProfile={setUserProfile}
                        onSave={handleSaveProfile}
                        t={t}
                    />
                );

            case 'resumeAnalyzer':
                return <ResumeAnalyzer setView={setView} />;

            case 'skillDemand':
                return <SkillDemandDashboard setView={setView} />;

            default:
                return null;
        }
    };

    return (
        <>
            <AnimatePresence>
                {showSplash && (
                    <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
                )}
            </AnimatePresence>
            {view === 'landing' ? (
                <LandingPage
                    onStartAnalysis={() => setView('home')}
                    onAskMentor={() => setView('chat')}
                />
            ) : (
                <Layout currentView={currentView} setView={setView} t={t}>
                    {renderContent()}
                </Layout>
            )}
        </>
    );
}