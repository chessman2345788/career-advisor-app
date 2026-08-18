import React, { useState, useEffect, useRef } from 'react';

const ProfilePage = ({ userProfile, setUserProfile, onSave, t }) => {
    const [activeTab, setActiveTab] = useState('personal');
    const [completion, setCompletion] = useState(0);
    const fileInputRef = useRef(null);

    // Calculate Profile Completion
    useEffect(() => {
        let filledFields = 0;
        const totalFields = 7; // Name, Bio, Skills, Phone, Location, Education, Experience

        if (userProfile.name) filledFields++;
        if (userProfile.bio) filledFields++;
        if (userProfile.skills && userProfile.skills.length > 0) filledFields++;
        if (userProfile.phone) filledFields++;
        if (userProfile.location) filledFields++;
        if (userProfile.education && userProfile.education.length > 0) filledFields++;
        if (userProfile.experience && userProfile.experience.length > 0) filledFields++;

        setCompletion(Math.round((filledFields / totalFields) * 100));
    }, [userProfile]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUserProfile({ ...userProfile, photoURL: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSkillAdd = (e) => {
        if (e.key === 'Enter' && e.target.value) {
            const newSkills = [...(userProfile.skills || []), e.target.value];
            setUserProfile({ ...userProfile, skills: newSkills });
            e.target.value = '';
        }
    };

    const removeSkill = (index) => {
        const newSkills = userProfile.skills.filter((_, i) => i !== index);
        setUserProfile({ ...userProfile, skills: newSkills });
    };

    const addEducation = () => {
        setUserProfile({
            ...userProfile,
            education: [...(userProfile.education || []), { school: '', degree: '', year: '' }]
        });
    };

    const updateEducation = (index, field, value) => {
        const newEdu = [...(userProfile.education || [])];
        newEdu[index][field] = value;
        setUserProfile({ ...userProfile, education: newEdu });
    };

    const removeEducation = (index) => {
        const newEdu = userProfile.education.filter((_, i) => i !== index);
        setUserProfile({ ...userProfile, education: newEdu });
    };

    const addExperience = () => {
        setUserProfile({
            ...userProfile,
            experience: [...(userProfile.experience || []), { company: '', role: '', duration: '' }]
        });
    };

    const updateExperience = (index, field, value) => {
        const newExp = [...(userProfile.experience || [])];
        newExp[index][field] = value;
        setUserProfile({ ...userProfile, experience: newExp });
    };

    const removeExperience = (index) => {
        const newExp = userProfile.experience.filter((_, i) => i !== index);
        setUserProfile({ ...userProfile, experience: newExp });
    };

    return (
        <div className="animate-fade-in max-w-5xl mx-auto pb-20">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-white">My Profile</h2>
                <button
                    onClick={onSave}
                    className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-white font-bold hover:shadow-lg transition-all transform hover:-translate-y-1"
                >
                    Save Changes
                </button>
            </div>

            {/* Hero Section */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8 backdrop-blur-sm">
                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/10 group-hover:border-cyan-500/50 transition-all">
                        {userProfile.photoURL ? (
                            <img src={userProfile.photoURL} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-4xl">
                                👤
                            </div>
                        )}
                    </div>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-sm font-bold">Change Photo</span>
                    </div>
                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                </div>

                <div className="flex-1 text-center md:text-left w-full">
                    <h3 className="text-2xl font-bold text-white mb-2">{userProfile.name || 'Your Name'}</h3>
                    <p className="text-gray-400 mb-4">{userProfile.bio || 'Add a bio to tell us about yourself'}</p>

                    <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                        <div
                            className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full transition-all duration-1000 ease-out"
                            style={{ width: `${completion}%` }}
                        ></div>
                    </div>
                    <p className="text-right text-xs text-cyan-400 mt-1 font-bold">{completion}% Complete</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-white/10 pb-1 overflow-x-auto">
                {['personal', 'skills', 'education', 'experience'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === tab
                                ? 'text-cyan-400 border-b-2 border-cyan-400'
                                : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm min-h-[400px]">

                {/* Personal Tab */}
                {activeTab === 'personal' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Full Name</label>
                            <input
                                type="text"
                                value={userProfile.name || ''}
                                onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                                className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Phone</label>
                            <input
                                type="text"
                                value={userProfile.phone || ''}
                                onChange={(e) => setUserProfile({ ...userProfile, phone: e.target.value })}
                                className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Location</label>
                            <input
                                type="text"
                                value={userProfile.location || ''}
                                onChange={(e) => setUserProfile({ ...userProfile, location: e.target.value })}
                                className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-sm font-medium text-gray-400">Bio / Professional Summary</label>
                            <textarea
                                rows="4"
                                value={userProfile.bio || ''}
                                onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
                                className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            />
                        </div>
                    </div>
                )}

                {/* Skills Tab */}
                {activeTab === 'skills' && (
                    <div className="animate-fade-in">
                        <div className="mb-6">
                            <label className="text-sm font-medium text-gray-400 mb-2 block">Add Skills (Press Enter)</label>
                            <input
                                type="text"
                                onKeyDown={handleSkillAdd}
                                placeholder="e.g. React, Node.js, Python..."
                                className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            />
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {userProfile.skills && userProfile.skills.map((skill, index) => (
                                <span key={index} className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 flex items-center gap-2">
                                    {skill}
                                    <button onClick={() => removeSkill(index)} className="hover:text-white">×</button>
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Education Tab */}
                {activeTab === 'education' && (
                    <div className="space-y-6 animate-fade-in">
                        {userProfile.education && userProfile.education.map((edu, index) => (
                            <div key={index} className="p-4 bg-white/5 rounded-xl border border-white/5 relative group">
                                <button onClick={() => removeEducation(index)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">🗑️</button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        placeholder="School / University"
                                        value={edu.school}
                                        onChange={(e) => updateEducation(index, 'school', e.target.value)}
                                        className="p-2 bg-transparent border-b border-white/10 text-white focus:border-cyan-500 outline-none"
                                    />
                                    <input
                                        placeholder="Degree"
                                        value={edu.degree}
                                        onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                                        className="p-2 bg-transparent border-b border-white/10 text-white focus:border-cyan-500 outline-none"
                                    />
                                    <input
                                        placeholder="Year"
                                        value={edu.year}
                                        onChange={(e) => updateEducation(index, 'year', e.target.value)}
                                        className="p-2 bg-transparent border-b border-white/10 text-white focus:border-cyan-500 outline-none"
                                    />
                                </div>
                            </div>
                        ))}
                        <button onClick={addEducation} className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/30 transition-all">
                            + Add Education
                        </button>
                    </div>
                )}

                {/* Experience Tab */}
                {activeTab === 'experience' && (
                    <div className="space-y-6 animate-fade-in">
                        {userProfile.experience && userProfile.experience.map((exp, index) => (
                            <div key={index} className="p-4 bg-white/5 rounded-xl border border-white/5 relative group">
                                <button onClick={() => removeExperience(index)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">🗑️</button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        placeholder="Company"
                                        value={exp.company}
                                        onChange={(e) => updateExperience(index, 'company', e.target.value)}
                                        className="p-2 bg-transparent border-b border-white/10 text-white focus:border-cyan-500 outline-none"
                                    />
                                    <input
                                        placeholder="Role"
                                        value={exp.role}
                                        onChange={(e) => updateExperience(index, 'role', e.target.value)}
                                        className="p-2 bg-transparent border-b border-white/10 text-white focus:border-cyan-500 outline-none"
                                    />
                                    <input
                                        placeholder="Duration (e.g. 2020 - Present)"
                                        value={exp.duration}
                                        onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                                        className="p-2 bg-transparent border-b border-white/10 text-white focus:border-cyan-500 outline-none"
                                    />
                                </div>
                            </div>
                        ))}
                        <button onClick={addExperience} className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/30 transition-all">
                            + Add Experience
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;
