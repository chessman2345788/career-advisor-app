import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Trophy, Medal, Star } from 'lucide-react';

export const StreakCounter = ({ streak = 0 }) => {
    return (
        <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full">
            <Flame className={`w-5 h-5 ${streak > 0 ? 'text-orange-500 fill-orange-500 animate-pulse' : 'text-gray-500'}`} />
            <div className="flex flex-col leading-none">
                <span className="text-xs text-gray-400 font-bold uppercase">Streak</span>
                <span className="text-orange-400 font-bold">{streak} Days</span>
            </div>
        </div>
    );
};

export const AchievementBadges = ({ completedTasks, totalTasks }) => {
    const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

    const badges = [
        { id: 'start', icon: <Star className="w-5 h-5" />, label: "First Step", desc: "Completed 1st Task", condition: completedTasks > 0, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
        { id: 'quarter', icon: <Medal className="w-5 h-5" />, label: "On Fire", desc: "25% Completed", condition: progress >= 25, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
        { id: 'half', icon: <Trophy className="w-5 h-5" />, label: "Halfway Hero", desc: "50% Completed", condition: progress >= 50, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
        { id: 'full', icon: <Trophy className="w-6 h-6" />, label: "Master", desc: "Roadmap Complete", condition: progress >= 100, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
    ];

    return (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {badges.map((badge) => (
                <motion.div
                    key={badge.id}
                    initial={{ opacity: 0.5, scale: 0.9 }}
                    animate={{
                        opacity: badge.condition ? 1 : 0.3,
                        scale: badge.condition ? 1 : 0.9,
                        filter: badge.condition ? 'grayscale(0%)' : 'grayscale(100%)'
                    }}
                    className={`
                        flex items-center gap-3 px-3 py-2 rounded-xl border min-w-[140px] transition-all
                        ${badge.condition ? `${badge.bg} ${badge.border}` : 'bg-gray-800/50 border-gray-700'}
                    `}
                >
                    <div className={`p-2 rounded-full bg-black/20 ${badge.condition ? badge.color : 'text-gray-500'}`}>
                        {badge.icon}
                    </div>
                    <div>
                        <div className={`text-xs font-bold ${badge.condition ? 'text-white' : 'text-gray-500'}`}>{badge.label}</div>
                        <div className="text-[10px] text-gray-500">{badge.desc}</div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};
