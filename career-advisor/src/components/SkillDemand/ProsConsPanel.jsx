import React from 'react';
import { motion } from 'framer-motion';

const ProsConsPanel = ({ pros, cons }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pros */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-green-500/5 p-6 rounded-2xl border border-green-500/20"
            >
                <h3 className="text-green-400 font-bold mb-4 flex items-center gap-2 text-lg">
                    <span>✅</span> Your Strengths
                </h3>
                <ul className="space-y-3">
                    {pros.map((pro, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-2 text-gray-300"
                        >
                            <span className="text-green-400 mt-1">•</span>
                            <span>{pro}</span>
                        </motion.li>
                    ))}
                </ul>
            </motion.div>

            {/* Cons */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-500/5 p-6 rounded-2xl border border-red-500/20"
            >
                <h3 className="text-red-400 font-bold mb-4 flex items-center gap-2 text-lg">
                    <span>⚠️</span> Areas to Improve
                </h3>
                <ul className="space-y-3">
                    {cons.map((con, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-2 text-gray-300"
                        >
                            <span className="text-red-400 mt-1">•</span>
                            <span>{con}</span>
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </div>
    );
};

export default ProsConsPanel;
