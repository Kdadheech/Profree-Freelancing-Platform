import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Briefcase, Calendar, DollarSign, ArrowLeft, Send, MessageSquare, IndianRupee, Tag, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { user } = useAuth();
    const [profileComplete, setProfileComplete] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            if (user && user.role === 'student') {
               try {
                   const { data } = await axios.get('/api/users/profile');
                   const isComplete = Boolean(data.bio && data.profilePhoto && data.skills?.length > 0 && data.resume);
                   setProfileComplete(isComplete);
               } catch(e) {}
            }
        };
        fetchProfile();
    }, [user]);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const { data } = await axios.get(`/api/jobs/${id}`);
                setJob(data);
            } catch (err) {
                toast.error('Failed to load job details');
                navigate('/jobs');
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center">
                <Navbar />
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
                <p className="text-slate-500 font-medium animate-pulse">Loading Job Info...</p>
            </div>
        );
    }

    if (!job) return null;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
            <Navbar />
            
            <div className="max-w-5xl mx-auto px-6 mt-12 md:mt-24">
                <button 
                    onClick={() => navigate('/jobs')}
                    className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-8 font-bold text-sm uppercase tracking-widest"
                >
                    <ArrowLeft size={16} /> Back to Listings
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Job Details Content */}
                        <motion.div 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800"
                        >
                            <div className="flex flex-wrap items-center gap-3 mb-6">
                                <span className="badge bg-indigo-50 text-indigo-600">{job.category}</span>
                                <span className="flex items-center gap-1 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                                    <Calendar size={12} /> Posted {new Date(job.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            
                            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 mb-8 tracking-tight uppercase leading-tight">
                                {job.title}
                            </h1>
                            
                            <div className="prose prose-slate dark:prose-invert max-w-none">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">Project Description</h3>
                                <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed text-lg">
                                    {job.description}
                                </p>
                            </div>

                            <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">Required Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {job.skillsRequired.map(skill => (
                                        <span key={skill} className="bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-xl text-sm font-bold border border-slate-100 dark:border-slate-800">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar Action Cards */}
                    <div className="lg:col-span-1 border-l border-slate-100 dark:border-slate-800 lg:pl-12 space-y-8">
                        <motion.div 
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
                        >
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Project Budget</p>
                            <div className="flex items-center justify-center gap-1 mb-8">
                                <IndianRupee size={28} className="text-slate-400" />
                                <span className="text-5xl font-black text-slate-900 dark:text-slate-100">{job.budget}</span>
                            </div>

                            <div className="space-y-4">
                                {!profileComplete ? (
                                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 rounded-xl text-center">
                                        <p className="text-amber-700 dark:text-amber-500 font-bold text-xs mb-3">⚠️ Complete your profile (Bio, Photo, Resume, Skills) to submit proposals.</p>
                                        <button 
                                            onClick={() => navigate('/profile')}
                                            className="w-full btn-secondary !bg-amber-500 !text-white !border-none py-3 text-sm flex items-center justify-center hover:!bg-amber-600 transition-colors"
                                        >
                                            Complete Profile
                                        </button>
                                    </div>
                                ) : (
                                    <button className="w-full btn-primary py-4 flex items-center justify-center gap-2 group">
                                        <Send size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /> Submit Proposal
                                    </button>
                                )}
                                <button 
                                    onClick={() => navigate('/messages', { state: { client: job.client, job: job } })}
                                    className="w-full py-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <MessageSquare size={18} /> Message Client
                                </button>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800"
                        >
                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">About the Client</h3>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-full bg-indigo-100 border-2 border-indigo-200 overflow-hidden flex items-center justify-center font-black text-indigo-700 text-2xl">
                                    {job.client?.profilePhoto ? (
                                        <img src={job.client.profilePhoto} alt={job.client.name} className="w-full h-full object-cover" />
                                    ) : (
                                        job.client?.name?.charAt(0) || 'C'
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-lg">{job.client?.name || 'Client Info Hidden'}</h4>
                                    <p className="text-slate-500 text-sm">{job.client?.bio || 'No bio provided'}</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                    <CheckCircle size={16} className="text-emerald-500" /> Payment Verified
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                    <Tag size={16} className="text-indigo-400" /> 5 Jobs Posted
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
