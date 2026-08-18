import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
    Sparkles, TrendingUp, FileText, Target, MessageSquare,
    Code, CheckCircle, ArrowRight, Star, Brain,
    BarChart3
} from 'lucide-react';

const ModernHomePage = ({ setView }) => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll();

    // Feature cards data
    const features = [
        {
            icon: <Target className="w-7 h-7" />,
            title: "AI Roadmap Builder",
            description: "Get a step-by-step journey from Zero → Job Ready.",
            accentColor: "#0891B2",
            delay: 0.1
        },
        {
            icon: <FileText className="w-7 h-7" />,
            title: "Resume Analyzer",
            description: "Instant ATS score, mistakes, improvements, and job fit.",
            accentColor: "#06B6D4",
            delay: 0.2
        },
        {
            icon: <TrendingUp className="w-7 h-7" />,
            title: "Skill Demand Heatmap",
            description: "See real-time skill trends. Learn what matters in 2025.",
            accentColor: "#F97316",
            delay: 0.3
        },
        {
            icon: <BarChart3 className="w-7 h-7" />,
            title: "Skill Gap Finder",
            description: "Know exactly what skills you miss — and how to fill them.",
            accentColor: "#0891B2",
            delay: 0.4
        },
        {
            icon: <MessageSquare className="w-7 h-7" />,
            title: "Interview Simulator",
            description: "Practice HR + technical interviews with AI.",
            accentColor: "#06B6D4",
            delay: 0.5
        },
        {
            icon: <Code className="w-7 h-7" />,
            title: "AI Project Generator",
            description: "Get project ideas + folder structure + README ready.",
            accentColor: "#F97316",
            delay: 0.6
        }
    ];

    // Why choose us features
    const benefits = [
        { icon: <Sparkles />, text: "100% Personalized", color: "#0891B2" },
        { icon: <TrendingUp />, text: "Real-Time Skill Trends", color: "#06B6D4" },
        { icon: <FileText />, text: "ATS-Level Resume Scoring", color: "#F97316" },
        { icon: <MessageSquare />, text: "Interview Prep", color: "#0891B2" },
        { icon: <Code />, text: "Project Generator", color: "#06B6D4" },
        { icon: <Target />, text: "Skill Gap Analysis", color: "#F97316" }
    ];

    // Success stories
    const testimonials = [
        {
            name: "Priya Sharma",
            role: "Frontend Developer",
            company: "Google",
            image: "👩‍💻",
            before: "Confused about career path",
            after: "Landed dream job in 3 months",
            rating: 5
        },
        {
            name: "Rahul Kumar",
            role: "Full Stack Developer",
            company: "Microsoft",
            image: "👨‍💻",
            before: "No interview confidence",
            after: "Cleared 5 interviews",
            rating: 5
        },
        {
            name: "Ananya Patel",
            role: "Data Scientist",
            company: "Amazon",
            image: "👩‍🔬",
            before: "Skill gap uncertainty",
            after: "Upskilled in 8 weeks",
            rating: 5
        }
    ];

    return (
        <div className="min-h-screen overflow-hidden" style={{ background: '#F9FAFB' }}>
            {/* Hero Section */}
            <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
                {/* Gradient Orbs */}
                <motion.div
                    className="absolute top-20 left-10 w-96 h-96 rounded-full blur-3xl"
                    style={{ background: 'rgba(8,145,178,0.08)' }}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl"
                    style={{ background: 'rgba(249,115,22,0.06)' }}
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.5, 0.3, 0.5],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                />

                <div className="relative z-10 max-w-6xl mx-auto text-center">
                    {/* Floating Brain Icon */}
                    <motion.div
                        className="inline-block mb-8"
                        animate={{
                            y: [0, -15, 0],
                            rotate: [0, 3, -3, 0],
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        <div className="relative">
                            <Brain className="w-20 h-20" style={{ color: '#0891B2' }} />
                            <motion.div
                                className="absolute inset-0 rounded-full blur-xl"
                                style={{ background: 'rgba(8,145,178,0.15)' }}
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.3, 0.6, 0.3],
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                        </div>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                        style={{ color: '#0F172A' }}
                    >
                        Stop Guessing.{' '}
                        <span style={{ color: '#0891B2' }}>
                            Start Growing.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-2xl md:text-3xl mb-4 font-semibold"
                        style={{ color: '#06B6D4' }}
                    >
                        Your AI Career Mentor for Students.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl mb-12 max-w-4xl mx-auto leading-relaxed"
                        style={{ color: '#64748B' }}
                    >
                        Personalized roadmaps, skill gap analysis, resume evaluation, live demand heatmaps,
                        project suggestions, interview prep — everything for your career success.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <motion.button
                            onClick={() => setView('roadmap')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group px-8 py-4 rounded-full text-white font-bold text-lg shadow-lg transition-all flex items-center gap-2"
                            style={{ background: '#0891B2', boxShadow: '0 10px 25px -5px rgba(8,145,178,0.4)' }}
                        >
                            Start Analysis
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.button>

                        <motion.button
                            onClick={() => setView('skillDemand')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full font-bold text-lg border-2 transition-all"
                            style={{ color: '#0891B2', borderColor: '#0891B2', background: 'transparent' }}
                        >
                            Explore Features
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* Feature Cards Section */}
            <section className="relative py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
                            Powerful Features for{' '}
                            <span style={{ color: '#0891B2' }}>
                                Your Success
                            </span>
                        </h2>
                        <p className="text-xl" style={{ color: '#64748B' }}>
                            Everything you need to accelerate your career journey
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <FeatureCard key={index} {...feature} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Roadmap Preview Section */}
            <section className="relative py-20 px-4" style={{ background: 'rgba(8,145,178,0.03)' }}>
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
                            Your 8-Week Career Roadmap
                        </h2>
                        <p className="text-xl" style={{ color: '#0891B2' }}>Fully Personalized. Fully Actionable.</p>
                    </motion.div>

                    <RoadmapPreview />
                </div>
            </section>

            {/* Success Stories */}
            <section className="relative py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
                            Student Success Stories
                        </h2>
                        <p className="text-xl" style={{ color: '#64748B' }}>
                            Thousands of students improved their career clarity
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((testimonial, index) => (
                            <TestimonialCard key={index} {...testimonial} delay={index * 0.2} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="relative py-20 px-4" style={{ background: 'rgba(8,145,178,0.03)' }}>
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
                            Why Choose Us?
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-50 transition-all"
                            >
                                <div style={{ color: benefit.color }}>
                                    {benefit.icon}
                                </div>
                                <span className="font-semibold text-lg" style={{ color: '#0F172A' }}>
                                    {benefit.text}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="relative py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-12 rounded-3xl border border-cyan-100"
                        style={{ background: 'linear-gradient(135deg, rgba(8,145,178,0.05), rgba(249,115,22,0.03))' }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#0F172A' }}>
                            Ready to Transform Your Career?
                        </h2>
                        <p className="text-xl mb-8" style={{ color: '#64748B' }}>
                            Join thousands of students who found their path to success
                        </p>
                        <motion.button
                            onClick={() => setView('roadmap')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-12 py-5 rounded-full text-white font-bold text-xl shadow-lg transition-all"
                            style={{ background: '#F97316', boxShadow: '0 10px 25px -5px rgba(249,115,22,0.4)' }}
                        >
                            Get Started Free →
                        </motion.button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

// Feature Card Component
const FeatureCard = ({ icon, title, description, accentColor, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative p-6 bg-white rounded-2xl border border-slate-100 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-50 transition-all cursor-pointer overflow-hidden"
        >
            {/* Icon */}
            <motion.div
                className="inline-flex p-4 rounded-2xl mb-4 text-white"
                style={{ background: accentColor }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
            >
                {icon}
            </motion.div>

            {/* Content */}
            <h3 className="text-xl font-bold mb-2" style={{ color: '#0F172A' }}>{title}</h3>
            <p style={{ color: '#64748B' }}>{description}</p>

            {/* Animated Arrow */}
            <motion.div
                className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: accentColor }}
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <span className="text-sm font-semibold">Learn More</span>
                <ArrowRight className="w-4 h-4" />
            </motion.div>
        </motion.div>
    );
};

// Roadmap Preview Component
const RoadmapPreview = () => {
    const weeks = [
        { week: 1, title: "Fundamentals", progress: 100 },
        { week: 2, title: "Core Concepts", progress: 75 },
        { week: 3, title: "Advanced Topics", progress: 50 },
        { week: 4, title: "Projects", progress: 25 },
    ];

    return (
        <div className="space-y-4">
            {weeks.map((week, index) => (
                <motion.div
                    key={week.week}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-cyan-200 hover:shadow-lg transition-all"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ background: '#0891B2' }}>
                                {week.week}
                            </div>
                            <div>
                                <h4 className="font-bold" style={{ color: '#0F172A' }}>Week {week.week}</h4>
                                <p className="text-sm" style={{ color: '#64748B' }}>{week.title}</p>
                            </div>
                        </div>
                        <CheckCircle className="w-6 h-6" style={{ color: '#0891B2' }} />
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full rounded-full"
                            style={{ background: 'linear-gradient(90deg, #0891B2, #06B6D4)' }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${week.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                        />
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

// Testimonial Card Component
const TestimonialCard = ({ name, role, company, image, before, after, rating, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay }}
            whileHover={{ y: -10 }}
            className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-50 transition-all"
        >
            {/* Profile */}
            <div className="flex items-center gap-4 mb-4">
                <div className="text-5xl">{image}</div>
                <div>
                    <h4 className="font-bold" style={{ color: '#0F172A' }}>{name}</h4>
                    <p className="text-sm" style={{ color: '#64748B' }}>{role} at {company}</p>
                </div>
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {[...Array(rating)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: delay + i * 0.1 }}
                    >
                        <Star className="w-5 h-5" style={{ fill: '#F97316', color: '#F97316' }} />
                    </motion.div>
                ))}
            </div>

            {/* Before/After */}
            <div className="space-y-2">
                <div className="flex items-start gap-2">
                    <span className="text-red-400">❌</span>
                    <p className="text-sm" style={{ color: '#64748B' }}>{before}</p>
                </div>
                <div className="flex items-start gap-2">
                    <span style={{ color: '#0891B2' }}>✅</span>
                    <p className="text-sm font-semibold" style={{ color: '#0891B2' }}>{after}</p>
                </div>
            </div>
        </motion.div>
    );
};

export default ModernHomePage;
