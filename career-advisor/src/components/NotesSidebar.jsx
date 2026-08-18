import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Save, Trash2, ChevronRight, ChevronLeft } from 'lucide-react';

const NotesSidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notes, setNotes] = useState('');
    const [lastSaved, setLastSaved] = useState(null);

    useEffect(() => {
        const savedNotes = localStorage.getItem('roadmap_notes');
        if (savedNotes) {
            setNotes(savedNotes);
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('roadmap_notes', notes);
        setLastSaved(new Date().toLocaleTimeString());
        setTimeout(() => setLastSaved(null), 2000);
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed right-0 top-1/2 transform -translate-y-1/2 bg-[#111827] border border-gray-700 border-r-0 rounded-l-xl p-2 z-40 transition-all hover:bg-gray-800 ${isOpen ? 'translate-x-[-320px]' : 'translate-x-0'}`}
            >
                {isOpen ? <ChevronRight className="w-5 h-5 text-cyan-400" /> : <PenTool className="w-5 h-5 text-cyan-400" />}
            </button>

            {/* Sidebar */}
            <motion.div
                initial={{ x: '100%' }}
                animate={{ x: isOpen ? 0 : '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="fixed right-0 top-0 bottom-0 w-80 bg-[#111827]/95 backdrop-blur-xl border-l border-gray-700 shadow-2xl z-30 flex flex-col"
            >
                <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gradient-to-r from-gray-900 to-gray-800">
                    <h3 className="text-white font-bold flex items-center gap-2">
                        <PenTool className="w-4 h-4 text-cyan-400" /> My Notes
                    </h3>
                    {lastSaved && <span className="text-xs text-green-400 animate-fade-in">Saved!</span>}
                </div>

                <div className="flex-1 p-4">
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="- Practice HTML tags&#10;- Watch CSS Grid tutorial&#10;- Build 1 mini project"
                        className="w-full h-full bg-transparent text-gray-300 text-sm resize-none focus:outline-none custom-scrollbar placeholder-gray-600"
                        spellCheck="false"
                    />
                </div>

                <div className="p-4 border-t border-gray-700 bg-gray-900/50 flex justify-between">
                    <button
                        onClick={() => { setNotes(''); localStorage.removeItem('roadmap_notes'); }}
                        className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                        title="Clear Notes"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-sm font-bold transition-colors"
                    >
                        <Save className="w-4 h-4" /> Save
                    </button>
                </div>
            </motion.div>
        </>
    );
};

export default NotesSidebar;
