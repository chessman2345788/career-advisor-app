import React, { useState } from 'react';

const ProjectBuilder = ({ setView }) => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [completedSteps, setCompletedSteps] = useState({});

    const projects = [
        {
            id: 1,
            title: "Personal Portfolio Website",
            level: "Beginner",
            tech: ["HTML", "CSS", "JavaScript"],
            time: "5-8 Hours",
            description: "Build a responsive personal portfolio to showcase your skills and projects. Essential for every developer.",
            steps: [
                "Set up the project structure (index.html, style.css, script.js).",
                "Create the Hero section with a photo and introduction.",
                "Build the 'About Me' section.",
                "Create a 'Projects' grid to display your work.",
                "Add a 'Contact' form (can use Formspree for backend).",
                "Make it responsive using CSS Media Queries.",
                "Deploy to GitHub Pages or Netlify."
            ],
            resources: [
                { title: "HTML/CSS Crash Course", url: "https://youtube.com" },
                { title: "GitHub Pages Guide", url: "https://pages.github.com" }
            ],
            github: "https://github.com/example/portfolio-starter"
        },
        {
            id: 2,
            title: "Task Management App",
            level: "Intermediate",
            tech: ["React", "Tailwind CSS", "LocalStorage"],
            time: "10-15 Hours",
            description: "A dynamic To-Do list app with features like adding, editing, deleting, and filtering tasks.",
            steps: [
                "Initialize a Vite + React project.",
                "Create components: TaskList, TaskItem, AddTaskForm.",
                "Implement state management for tasks (useState).",
                "Add functionality to add and delete tasks.",
                "Implement 'Edit' and 'Mark as Completed' features.",
                "Save data to LocalStorage for persistence.",
                "Style with Tailwind CSS for a modern look."
            ],
            resources: [
                { title: "React Hooks Guide", url: "https://react.dev" },
                { title: "Tailwind CSS Docs", url: "https://tailwindcss.com" }
            ],
            github: "https://github.com/example/todo-app"
        },
        {
            id: 3,
            title: "E-Commerce Dashboard",
            level: "Advanced",
            tech: ["React", "Chart.js", "Firebase"],
            time: "20+ Hours",
            description: "A comprehensive dashboard showing sales data, recent orders, and product management.",
            steps: [
                "Set up Firebase for authentication and database.",
                "Create the layout with a sidebar and top navbar.",
                "Build the 'Overview' page with charts (Chart.js).",
                "Implement a 'Products' table with CRUD operations.",
                "Add user authentication (Login/Signup).",
                "Protect routes using React Router.",
                "Deploy the full application."
            ],
            resources: [
                { title: "Firebase React Guide", url: "https://firebase.google.com" },
                { title: "Chart.js Documentation", url: "https://www.chartjs.org" }
            ],
            github: "https://github.com/example/dashboard"
        }
    ];

    const toggleStep = (projectId, stepIndex) => {
        const key = `${projectId}-${stepIndex}`;
        setCompletedSteps(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="animate-fade-in max-w-6xl mx-auto pb-20">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => setView('home')}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                    ← Back
                </button>
                <div>
                    <h2 className="text-3xl font-bold text-white">Project Builder 🛠️</h2>
                    <p className="text-gray-400">Build real-world projects to fill your portfolio.</p>
                </div>
            </div>

            {!selectedProject ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map(project => (
                        <div
                            key={project.id}
                            onClick={() => setSelectedProject(project)}
                            className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 hover:bg-white/10 transition-all cursor-pointer relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="text-6xl">🏗️</span>
                            </div>

                            <span className={`text-xs px-2 py-1 rounded border mb-4 inline-block ${project.level === 'Beginner' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                    project.level === 'Intermediate' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                                        'bg-red-500/10 border-red-500/20 text-red-400'
                                }`}>
                                {project.level}
                            </span>

                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">{project.title}</h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="text-xs px-2 py-1 rounded bg-black/30 text-gray-300">{t}</span>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span>⏱️ {project.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="animate-fade-in">
                    <button
                        onClick={() => setSelectedProject(null)}
                        className="mb-6 text-sm text-cyan-400 hover:text-cyan-300 hover:underline"
                    >
                        ← Back to Projects
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                                <h1 className="text-3xl font-bold text-white mb-4">{selectedProject.title}</h1>
                                <p className="text-gray-300 leading-relaxed mb-6">{selectedProject.description}</p>

                                <div className="flex gap-4 mb-8">
                                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors flex items-center gap-2">
                                        <span>GitHub Repo</span>
                                    </a>
                                    <button className="px-4 py-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-sm font-bold transition-colors flex items-center gap-2">
                                        <span>▶️ Watch Demo</span>
                                    </button>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-4">Build Steps</h3>
                                <div className="space-y-3">
                                    {selectedProject.steps.map((step, index) => {
                                        const isCompleted = completedSteps[`${selectedProject.id}-${index}`];
                                        return (
                                            <div
                                                key={index}
                                                onClick={() => toggleStep(selectedProject.id, index)}
                                                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${isCompleted ? 'bg-green-500/5 border-green-500/20' : 'bg-black/20 border-white/5 hover:border-white/10'
                                                    }`}
                                            >
                                                <div className={`mt-1 w-5 h-5 rounded border flex items-center justify-center transition-colors ${isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-500'
                                                    }`}>
                                                    {isCompleted && <span className="text-white text-xs">✓</span>}
                                                </div>
                                                <p className={`text-sm ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-200'}`}>{step}</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <h4 className="font-bold text-white mb-4">Tech Stack</h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedProject.tech.map((t, i) => (
                                        <span key={i} className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20">{t}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <h4 className="font-bold text-white mb-4">Resources</h4>
                                <ul className="space-y-3">
                                    {selectedProject.resources.map((res, i) => (
                                        <li key={i}>
                                            <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2">
                                                <span>🔗</span> {res.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectBuilder;
