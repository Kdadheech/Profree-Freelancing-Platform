import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, Loader2, IndianRupee, Calendar, Type } from 'lucide-react';

const PostJob = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    deadline: '',
    category: 'Web Dev',
    skillsRequired: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [profileComplete, setProfileComplete] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      toast.error('Please login to access this page');
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        try {
          const { data } = await axios.get('/api/users/profile');
          const isComplete = Boolean(data.bio && data.profilePhoto);
          setProfileComplete(isComplete);
        } catch(e) {}
      }
    };
    fetchProfile();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formattedData = {
        ...formData,
        skillsRequired: formData.skillsRequired.split(',').map(s => s.trim())
      };
      await axios.post('/api/jobs', formattedData);
      toast.success('Job posted successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="animate-spin text-indigo-600" size={48} />
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-6 py-12">
        <div className="max-w-3xl w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-10 border border-gray-100 dark:border-gray-800">
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-black text-gray-900 dark:text-gray-100 tracking-tight">Post a New Gig</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">Reach out to thousands of talented students</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="col-span-1 md:col-span-2 space-y-2">
              <label className="text-sm font-black uppercase text-gray-400 tracking-widest">Job Title</label>
              <div className="relative">
                <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-bold text-gray-900 dark:text-gray-100"
                  placeholder="e.g. Need a React Developer for Landing Page"
                  required
                />
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 space-y-2">
              <label className="text-sm font-black uppercase text-gray-400 tracking-widest">Description</label>
              <textarea 
                rows="4"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full p-6 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-medium text-gray-900 dark:text-gray-100"
                placeholder="Explain the project milestones, deliverables and requirements..."
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black uppercase text-gray-400 tracking-widest">Budget (₹)</label>
              <div className="relative">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                <input 
                  type="number" 
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-bold text-gray-900 dark:text-gray-100"
                  placeholder="50"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black uppercase text-gray-400 tracking-widest">Deadline</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                <input 
                  type="date" 
                  value={formData.deadline}
                  onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-bold text-gray-900 dark:text-gray-100"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black uppercase text-gray-400 tracking-widest">Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-bold text-gray-900 dark:text-gray-100 appearance-none cursor-pointer"
              >
                <option value="Web Dev">Web Development</option>
                <option value="Design">Graphic Design</option>
                <option value="Writing">Content Writing</option>
                <option value="Marketing">Digital Marketing</option>
              </select>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-black uppercase text-gray-400 tracking-widest">Required Skills (comma separated)</label>
                <input 
                  type="text" 
                  value={formData.skillsRequired}
                  onChange={(e) => setFormData({...formData, skillsRequired: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-bold text-gray-900 dark:text-gray-100"
                  placeholder="React, CSS, Node"
                  required
                />
            </div>

            {!profileComplete ? (
               <div className="col-span-1 md:col-span-2 mt-6">
                 <div className="bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-500 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between font-bold shadow-sm border border-amber-200 dark:border-amber-800 gap-4">
                    <span>⚠️ Your profile must be 100% complete to post a job. (Requires Bio & Profile Photo)</span>
                    <button type="button" onClick={() => navigate('/profile')} className="px-6 py-3 w-full md:w-auto bg-amber-500 text-white rounded-xl shadow-md uppercase tracking-widest text-xs hover:bg-amber-600 transition-colors">Complete Profile</button>
                 </div>
               </div>
            ) : (
              <button 
                type="submit" 
                disabled={loading}
                className="col-span-1 md:col-span-2 btn-primary py-5 text-lg flex items-center justify-center space-x-2 mt-6"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : (
                    <>
                      <PlusCircle size={24} />
                      <span>Publish Project</span>
                    </>
                )}
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
