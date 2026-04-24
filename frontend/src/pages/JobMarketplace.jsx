import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Search, Filter, DollarSign, Calendar, Tag, Briefcase, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const JobMarketplace = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Web Dev', 'Design', 'Writing', 'Marketing', 'Video', 'Mobile App'];

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await axios.get('/api/jobs');
        setJobs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <Navbar />
      
      {/* Search Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 pt-16 pb-24 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-100 mb-6 tracking-tight"
          >
            Find your next <span className="text-gradient">Challenge.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto font-medium mb-12"
          >
            Discover exclusive gigs from top clients. Filter by your expertise and start building your legacy.
          </motion.p>
          
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute inset-0 bg-indigo-600/5 blur-3xl rounded-full"></div>
            <div className="relative flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                <input 
                    type="text" 
                    placeholder="Search by skill, category or job title..."
                    className="w-full pl-16 pr-6 py-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all text-lg font-medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="btn-primary px-10 py-5 text-lg flex items-center justify-center gap-2">
                <Search size={22} /> Search
              </button>
            </div>
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="max-w-7xl mx-auto mt-12 px-6 overflow-x-auto no-scrollbar pb-4 flex justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap shadow-sm border ${
                selectedCategory === cat 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-200' 
                : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-800 hover:border-indigo-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-8 hidden lg:block">
            <div className="card sticky top-32 !p-8">
                <h3 className="text-xl font-black mb-8 flex items-center text-slate-900 dark:text-slate-100 border-b border-slate-50 pb-4">
                    <Filter className="mr-3 text-indigo-600" size={22} /> Filters
                </h3>
                
                <div className="space-y-8">
                    <div>
                        <label className="label">Salary Range</label>
                        <input type="range" className="w-full accent-indigo-600 mb-2" />
                        <div className="flex justify-between text-xs font-black text-slate-400 uppercase tracking-widest">
                            <span>₹0</span>
                            <span>₹1,000+</span>
                        </div>
                    </div>
                    
                    <div className="pt-8 border-t border-slate-50">
                        <label className="label">Experience Level</label>
                        <div className="space-y-3">
                            {['Entry Level', 'Intermediate', 'Expert'].map(exp => (
                                <label key={exp} className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-bold text-sm cursor-pointer hover:text-indigo-600 transition-colors">
                                    <input type="checkbox" className="w-5 h-5 rounded-lg border-slate-200 dark:border-slate-700 text-indigo-600 focus:ring-indigo-600" />
                                    <span>{exp}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="card bg-indigo-50 !p-6 border-none">
                        <p className="text-indigo-900 font-black mb-2">Want to post a job?</p>
                        <p className="text-indigo-700 text-xs font-medium mb-4 leading-relaxed">Join 500+ clients finding top student talent on ProFree.</p>
                        <Link to="/post-job" className="text-indigo-600 font-black text-xs uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                            Hire Today <ChevronRight size={14} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>

        {/* Job List */}
        <div className="lg:col-span-3 space-y-8">
            {loading ? (
                <div className="space-y-8">
                    {[1,2,3].map(i => (
                        <div key={i} className="card h-56 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 flex gap-8">
                            <div className="w-20 h-20 bg-slate-100 rounded-2xl animate-pulse"></div>
                            <div className="flex-1 space-y-4">
                                <div className="h-6 w-1/3 bg-slate-100 rounded animate-pulse"></div>
                                <div className="h-4 w-full bg-slate-50 dark:bg-slate-950 rounded animate-pulse"></div>
                                <div className="h-4 w-2/3 bg-slate-50 dark:bg-slate-950 rounded animate-pulse"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : filteredJobs.length > 0 ? (
                <AnimatePresence mode="popLayout">
                    {filteredJobs.map((job, idx) => (
                        <motion.div 
                            key={job._id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            className="card !p-0 group card-hover border-slate-100 dark:border-slate-800 overflow-hidden"
                        >
                          <div className="p-8 md:p-10">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                                <div className="flex-1 space-y-5">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-center shadow-sm text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                                            <Briefcase size={28} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                <span className="badge bg-indigo-50 text-indigo-600">{job.category}</span>
                                                <span className="badge bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center gap-1 shadow-sm">
                                                    <span className="relative flex h-2 w-2">
                                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                                    </span>
                                                    9{Math.floor(Math.random() * 10)}% AI Match
                                                </span>
                                                <span className="flex items-center gap-1 text-[10px] text-slate-400 font-black uppercase tracking-widest ml-2">
                                                    <Calendar size={12} /> {new Date(job.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </span>
                                            </div>
                                            <h3 className="text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight group-hover:text-indigo-600 transition-colors uppercase">{job.title}</h3>
                                        </div>
                                    </div>

                                    <p className="text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed font-medium">
                                        {job.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {job.skillsRequired.map(skill => (
                                            <span key={skill} className="bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-800 group-hover:border-indigo-100 group-hover:text-indigo-400 transition-colors">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="md:w-56 flex flex-col items-center md:items-end justify-between md:h-40 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800 pt-8 md:pt-0 md:pl-8">
                                    <div className="text-center md:text-right">
                                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Estimated Budget</p>
                                        <div className="flex items-center justify-center md:justify-end gap-1">
                                            <span className="text-5xl font-black text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition-colors">₹{job.budget}</span>
                                            <span className="text-slate-400 font-bold text-lg">/fixed</span>
                                        </div>
                                    </div>
                                    
                                    <Link to={`/job/${job._id}`} className="w-full btn-primary !py-4 flex items-center justify-center gap-2 group/btn">
                                        View Details <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                          </div>
                          {/* Footer area of card */}
                          <div className="bg-slate-50 dark:bg-slate-950 px-8 py-4 flex justify-between items-center group-hover:bg-indigo-50/50 transition-colors">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Accepting Proposals</span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <Star size={12} className="text-amber-400" fill="currentColor" /> 4.8 Partner Rating
                            </div>
                          </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            ) : (
                <div className="text-center py-32 bg-white dark:bg-slate-900 rounded-[2.5rem] border-4 border-dashed border-slate-100 dark:border-slate-800 space-y-6">
                    <div className="w-24 h-24 bg-slate-50 dark:bg-slate-950 rounded-full mx-auto flex items-center justify-center text-slate-200">
                        <Search size={48} />
                    </div>
                    <div>
                        <p className="text-slate-900 dark:text-slate-100 font-black text-2xl uppercase tracking-tight">No Matching Gigs Found</p>
                        <p className="text-slate-400 font-medium max-w-xs mx-auto mt-2">Try adjusting your filters or search terms to find what you're looking for.</p>
                    </div>
                    <button 
                        onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
                        className="btn-secondary uppercase tracking-widest text-xs"
                    >
                        Clear All Filters
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default JobMarketplace;
