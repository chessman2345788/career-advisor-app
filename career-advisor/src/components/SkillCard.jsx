import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Circle, ChevronDown, BookOpen, Video, Code, Clock, BarChart } from 'lucide-react';

const SkillCard = ({ task, isCompleted, isExpanded, onToggle, onExpand }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
                group rounded-2xl border transition-all duration-300 overflow-hidden relative
                ${isCompleted
                    ? 'bg-green-500/5 border-green-500/20'
                    : 'bg-white/5 border-white/10 hover:border-cyan-500/30 hover:bg-white/10'}
            `}
        >
            {/* Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />

            {/* Task Header */}
            <div className="p-5 flex items-start gap-4 cursor-pointer relative z-10" onClick={() => onExpand(task.id)}>
                {/* Checkbox */}
                <button
                    onClick={(e) => { e.stopPropagation(); onToggle(task.id); }}
                    className={`
                        mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all shrink-0
                        ${isCompleted
                            ? 'bg-green-500 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]'
                            : 'border-gray-500 hover:border-cyan-400'}
                    `}
                >
                    {isCompleted && <CheckCircle className="w-4 h-4 text-white" />}
                </button>

                <div className="flex-1">
                    <div className="flex justify-between items-center">
                        <h4 className={`text-lg font-bold transition-colors ${isCompleted ? 'text-green-400 line-through opacity-70' : 'text-white group-hover:text-cyan-300'}`}>
                            {task.title}
                        </h4>
                        <ChevronDown
                            className={`text-gray-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                    </div>
                    <p className="text-gray-400 text-sm mt-1">{task.description}</p>

                    {/* Meta Tags */}
                    <div className="flex flex-wrap gap-3 mt-3">
                        {/* Difficulty Meter */}
                        <div className="flex items-center gap-1 px-2 py-1 rounded bg-black/20 border border-white/5">
                            <BarChart className="w-3 h-3 text-gray-400" />
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-1.5 h-1.5 rounded-full ${i < (task.difficultyLevel / 20) ? 'bg-cyan-400' : 'bg-gray-700'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Time */}
                        <div className="flex items-center gap-1 px-2 py-1 rounded bg-black/20 border border-white/5 text-xs text-gray-300">
                            <Clock className="w-3 h-3" />
                            {task.time}
                        </div>

                        {/* Tags */}
                        {task.tags?.map((tag, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-300">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 pt-0 relative z-10">
                            <div className="h-px w-full bg-white/10 mb-5"></div>

                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Resources */}
                                <div>
                                    <h5 className="text-sm font-bold text-gray-300 uppercase mb-3 flex items-center gap-2">
                                        <BookOpen className="w-4 h-4 text-cyan-400" /> Learning Resources
                                    </h5>
                                    <ul className="space-y-2">
                                        {task.resources.map((res, i) => (
                                            <li key={i}>
                                                <a
                                                    href={res.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors group/link"
                                                >
                                                    <span className="p-1.5 rounded-md bg-white/5 group-hover/link:bg-cyan-500/20 transition-colors">
                                                        {res.type === 'video' ? <Video className="w-3 h-3" /> : <BookOpen className="w-3 h-3" />}
                                                    </span>
                                                    {res.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Projects */}
                                <div>
                                    <h5 className="text-sm font-bold text-gray-300 uppercase mb-3 flex items-center gap-2">
                                        <Code className="w-4 h-4 text-purple-400" /> Practice Projects
                                    </h5>
                                    <div className="space-y-3">
                                        {task.projects.map((proj, i) => (
                                            <div key={i} className="bg-black/20 p-3 rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors">
                                                <div className="flex justify-between items-start mb-1">
                                                    <span className="text-white font-bold text-sm">{proj.title}</span>
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${proj.level === 'Beginner' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                                            proj.level === 'Intermediate' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                                                                'bg-red-500/10 border-red-500/20 text-red-400'
                                                        }`}>
                                                        {proj.level}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-400 mb-2">{proj.desc}</p>
                                                <button className="w-full py-1.5 text-xs font-bold bg-white/5 hover:bg-white/10 hover:text-cyan-400 text-gray-300 rounded-lg transition-colors border border-white/10">
                                                    Start Project
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default SkillCard;
