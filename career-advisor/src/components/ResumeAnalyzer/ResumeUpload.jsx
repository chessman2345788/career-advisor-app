import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ResumeUpload = ({ onUpload, isAnalyzing }) => {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles?.length > 0) {
            onUpload(acceptedFiles[0]);
        }
    }, [onUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'application/pdf': ['.pdf'] },
        multiple: false,
        disabled: isAnalyzing
    });

    return (
        <div className="w-full max-w-2xl mx-auto mb-12">
            <motion.div
                {...getRootProps()}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`
                    relative overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer
                    ${isDragActive ? 'border-cyan-400 bg-cyan-500/10' : 'border-gray-600 bg-gray-800/50 hover:border-cyan-500/50 hover:bg-gray-800'}
                    ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}
                `}
            >
                <input {...getInputProps()} />

                <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                    <div className={`p-4 rounded-full mb-4 ${isDragActive ? 'bg-cyan-500/20' : 'bg-gray-700/50'}`}>
                        {isAnalyzing ? (
                            <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                        ) : (
                            <UploadCloud className={`w-10 h-10 ${isDragActive ? 'text-cyan-400' : 'text-gray-400'}`} />
                        )}
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">
                        {isAnalyzing ? "Analyzing Resume..." : "Upload your Resume PDF"}
                    </h3>

                    <p className="text-gray-400 text-sm max-w-xs mx-auto">
                        {isAnalyzing
                            ? "Our AI is extracting skills, projects, and experience..."
                            : "Drag & drop your file here, or click to browse. We'll analyze it instantly."}
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-50"></div>
            </motion.div>
        </div>
    );
};

export default ResumeUpload;
