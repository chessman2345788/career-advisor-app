import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Lightbulb, ArrowRight } from 'lucide-react';

const SuggestionsPanel = ({ suggestions }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#111827]/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg col-span-1 md:col-span-2 lg:col-span-3"
        >
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                <span>💡</span> AI Recommendations
            </h3>

            <div className="grid gap-4">
                {suggestions.map((suggestion, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + (index * 0.1) }}
                        className={`p-4 rounded-xl border flex items-start gap-4 ${suggestion.type === 'critical'
                                ? 'bg-red-500/10 border-red-500/20'
                                : 'bg-blue-500/10 border-blue-500/20'
                            }`}
                    >
                        <div className={`p-2 rounded-lg shrink-0 ${suggestion.type === 'critical' ? 'bg-red-500/20' : 'bg-blue-500/20'
                            }`}>
                            {suggestion.type === 'critical' ? (
                                <AlertTriangle className={`w-5 h-5 ${suggestion.type === 'critical' ? 'text-red-400' : 'text-blue-400'}`} />
                            ) : (
                                <Lightbulb className="w-5 h-5 text-blue-400" />
                            )}
                        </div>

                        <div className="flex-1">
                            <h4 className={`font-bold text-sm mb-1 ${suggestion.type === 'critical' ? 'text-red-400' : 'text-blue-400'
                                }`}>
                                {suggestion.type === 'critical' ? 'Critical Fix Needed' : 'Optimization Tip'}
                            </h4>
                            <p className="text-gray-300 text-sm leading-relaxed">{suggestion.text}</p>
                        </div>

                        <button className="hidden md:flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-white transition-colors">
                            Fix Now <ArrowRight className="w-3 h-3" />
                        </button>
                    </motion.div>
                ))}

                {suggestions.length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                        <p>Great job! No critical issues found.</p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default SuggestionsPanel;
