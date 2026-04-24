import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Briefcase, GraduationCap, 
  Plus, X, Upload, FileText, CheckCircle, 
  Loader2, ExternalLink, Trash2, Star, ShieldCheck, Award, FileBadge 
} from 'lucide-react';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '',
    bio: '',
    skills: [],
    education: [],
    portfolio: [],
    resume: '',
    profilePhoto: ''
  });

  const [newSkill, setNewSkill] = useState('');
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axios.get('/api/users/profile');
        setProfileData(data);
      } catch (err) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await axios.put('/api/users/profile', profileData);
      setProfileData(data);
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('resume', file);

    setUploadingResume(true);
    try {
      const { data } = await axios.post('/api/users/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setProfileData({ ...profileData, resume: data.resume });
      toast.success('Resume uploaded successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploadingResume(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('profilePhoto', file);

    setUploadingPhoto(true);
    try {
      const { data } = await axios.post('/api/users/profile-photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setProfileData({ ...profileData, profilePhoto: data.profilePhoto });
      
      if (setUser) {
         setUser({ ...user, profilePhoto: data.profilePhoto });
      }

      toast.success('Profile photo updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const addSkill = () => {
    if (newSkill && !profileData.skills.includes(newSkill)) {
      setProfileData({
        ...profileData,
        skills: [...profileData.skills, newSkill]
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter(s => s !== skillToRemove)
    });
  };

  const addEducation = () => {
    setProfileData({
      ...profileData,
      education: [...profileData.education, { school: '', degree: '', year: '' }]
    });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...profileData.education];
    updated[index][field] = value;
    setProfileData({ ...profileData, education: updated });
  };

  const removeEducation = (index) => {
    const updated = profileData.education.filter((_, i) => i !== index);
    setProfileData({ ...profileData, education: updated });
  };

  const addPortfolio = () => {
    setProfileData({
      ...profileData,
      portfolio: [...profileData.portfolio, { title: '', link: '', description: '' }]
    });
  };

  const updatePortfolio = (index, field, value) => {
    const updated = [...profileData.portfolio];
    updated[index][field] = value;
    setProfileData({ ...profileData, portfolio: updated });
  };

  const removePortfolio = (index) => {
    const updated = profileData.portfolio.filter((_, i) => i !== index);
    setProfileData({ ...profileData, portfolio: updated });
  };


  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <Loader2 className="animate-spin text-indigo-600" size={48} />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-6 pt-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="card text-center">
              <div className="relative inline-block mx-auto mb-4">
                <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 border-4 border-white shadow-xl overflow-hidden relative group">
                  {profileData.profilePhoto ? (
                    <img src={profileData.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User size={64} />
                  )}
                  <label className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    {uploadingPhoto ? <Loader2 className="animate-spin" size={24} /> : <Upload size={24} />}
                    <span className="text-[10px] font-bold mt-1 uppercase tracking-widest">{uploadingPhoto ? '...' : 'Upload'}</span>
                    <input type="file" className="hidden" accept="image/jpeg, image/png, image/webp" onChange={handlePhotoUpload} disabled={uploadingPhoto} />
                  </label>
                </div>
                <div className="absolute bottom-1 right-1 bg-emerald-500 w-6 h-6 rounded-full border-4 border-white z-10"></div>
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">{profileData.name}</h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium capitalize mb-6">{user.role}</p>
              
              <div className="flex flex-col gap-3 mt-2">
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-2xl flex items-start gap-4 shadow-sm relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-2 opacity-10">
                      <ShieldCheck size={48} />
                   </div>
                   <div className="bg-emerald-100 dark:bg-emerald-800/50 p-2 rounded-full text-emerald-600 dark:text-emerald-400">
                     <FileBadge size={20} />
                   </div>
                   <div className="text-left flex-1 relative z-10">
                     <p className="font-black text-sm text-emerald-900 dark:text-emerald-100 flex items-center gap-1">
                       University Verified <CheckCircle size={12} className="text-emerald-500" />
                     </p>
                     <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest mt-1">ID & Email Authenticated</p>
                   </div>
                </div>
              </div>
            </div>

            <div className="card !p-0 overflow-hidden border border-amber-100 dark:border-amber-900/30">
              <div className="bg-amber-50 dark:bg-amber-900/10 p-5 border-b border-amber-100 dark:border-amber-900/30 flex items-center justify-between">
                 <h3 className="text-xs font-black text-amber-800 dark:text-amber-500 uppercase tracking-widest flex items-center gap-2">
                    <Award size={16} /> Trust Score
                 </h3>
                 <span className="bg-amber-500 text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider shadow-sm">Top Rated</span>
              </div>
              <div className="p-5 space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Job Success Rate</span>
                    <span className="font-black text-emerald-600">98%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>
                
                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                   <div className="flex justify-between items-center">
                     <span className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Completed Gigs</span>
                     <span className="font-black text-slate-900 dark:text-slate-100">12 Projects</span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Response Time</span>
                     <span className="font-black text-slate-900 dark:text-slate-100">&lt; 1 Hour</span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Payments</span>
                     <span className="font-black text-emerald-600 flex items-center gap-1"><ShieldCheck size={12}/> Escrow Secured</span>
                   </div>
                </div>
              </div>
            </div>


          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Resume Section */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card !p-8 bg-gradient-to-br from-indigo-600 to-purple-700 text-white"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black flex items-center gap-3">
                    <FileText size={28} /> Professional Resume
                  </h3>
                  <p className="text-indigo-100 mt-1">Upload your latest CV to stand out to clients.</p>
                </div>
                {profileData.resume && (
                  <a 
                    href={`${profileData.resume}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 bg-white dark:bg-slate-900/20 rounded-lg hover:bg-white dark:bg-slate-900/30 transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-4">
                {profileData.resume ? (
                  <div className="bg-white dark:bg-slate-900/10 px-4 py-3 rounded-xl border border-white/20 flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-500 rounded-lg">
                        <CheckCircle size={16} />
                      </div>
                      <span className="font-bold text-sm truncate max-w-[200px]">
                        {profileData.resume.split('-').pop()}
                      </span>
                    </div>
                    <label className="cursor-pointer bg-white dark:bg-slate-900 text-indigo-600 px-4 py-1.5 rounded-lg font-bold text-xs uppercase hover:bg-indigo-50 transition-colors">
                      Update
                      <input type="file" className="hidden" onChange={handleResumeUpload} accept=".pdf,.doc,.docx" />
                    </label>
                  </div>
                ) : (
                  <label className="w-full flex flex-col items-center justify-center border-2 border-dashed border-white/30 rounded-2xl p-8 cursor-pointer hover:bg-white dark:bg-slate-900/5 transition-colors">
                    <Upload size={32} className="mb-3 text-indigo-200" />
                    <span className="font-black text-lg">Click to Upload Resume</span>
                    <span className="text-sm text-indigo-200 mt-1">PDF, DOC, DOCX up to 5MB</span>
                    <input type="file" className="hidden" onChange={handleResumeUpload} accept=".pdf,.doc,.docx" />
                  </label>
                )}
                {uploadingResume && <Loader2 className="animate-spin" />}
              </div>
            </motion.div>

            {/* Basic Info */}
            <form onSubmit={handleUpdateProfile} className="space-y-8">
              <div className="card !p-8">
                <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-3">
                  <User className="text-indigo-600" /> Professional Overview
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="label">Full Name</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="label">Bio / About Me</label>
                    <textarea 
                      className="input-field min-h-[120px]" 
                      placeholder="Tell us about yourself..."
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Skills Selection */}
              <div className="card !p-8">
                <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-3">
                  <Briefcase className="text-indigo-600" /> Skills & Expertise
                </h3>
                
                <div className="mb-6">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="Add a skill (e.g. React, UI Design)"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    />
                    <button 
                      type="button"
                      onClick={addSkill}
                      className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                      <Plus size={24} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <AnimatePresence>
                    {profileData.skills.map((skill, index) => (
                      <motion.div 
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl border border-indigo-100 font-bold text-sm"
                      >
                        {skill}
                        <button 
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="hover:text-red-500 transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {profileData.skills.length === 0 && (
                    <p className="text-slate-400 italic">No skills added yet.</p>
                  )}
                </div>
              </div>

              {/* Education Section */}
              <div className="card !p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-3">
                    <GraduationCap className="text-indigo-600" /> Education Details
                  </h3>
                  <button type="button" onClick={addEducation} className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors">
                    <Plus size={20} />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <AnimatePresence>
                    {profileData.education.map((edu, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-6 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-2xl relative group overflow-hidden"
                      >
                        <button type="button" onClick={() => removeEducation(index)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors md:opacity-0 md:group-hover:opacity-100">
                          <Trash2 size={18} />
                        </button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="md:col-span-2">
                            <label className="label">Institution / School</label>
                            <input type="text" className="input-field bg-white dark:bg-slate-900" placeholder="e.g. Stanford University" value={edu.school} onChange={e => updateEducation(index, 'school', e.target.value)} />
                          </div>
                          <div>
                            <label className="label">Degree</label>
                            <input type="text" className="input-field bg-white dark:bg-slate-900" placeholder="e.g. B.Tech Computer Science" value={edu.degree} onChange={e => updateEducation(index, 'degree', e.target.value)} />
                          </div>
                          <div>
                            <label className="label">Completion Year</label>
                            <input type="text" className="input-field bg-white dark:bg-slate-900" placeholder="e.g. 2024" value={edu.year} onChange={e => updateEducation(index, 'year', e.target.value)} />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {profileData.education.length === 0 && (
                    <div className="text-center py-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl text-slate-400">
                      <GraduationCap size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="font-medium">No education details added yet</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Portfolio Section */}
              <div className="card !p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-3">
                    <Briefcase className="text-indigo-600" /> Projects & Portfolio
                  </h3>
                  <button type="button" onClick={addPortfolio} className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors">
                    <Plus size={20} />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <AnimatePresence>
                    {profileData.portfolio.map((item, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-6 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-2xl relative group overflow-hidden"
                      >
                        <button type="button" onClick={() => removePortfolio(index)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors md:opacity-0 md:group-hover:opacity-100">
                          <Trash2 size={18} />
                        </button>
                        <div className="grid grid-cols-1 gap-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Project Title</label>
                                <input type="text" className="input-field bg-white dark:bg-slate-900" placeholder="e.g. E-Commerce App" value={item.title} onChange={e => updatePortfolio(index, 'title', e.target.value)} />
                            </div>
                            <div>
                                <label className="label">Project Link (URL)</label>
                                <input type="url" className="input-field bg-white dark:bg-slate-900" placeholder="e.g. https://github.com/..." value={item.link} onChange={e => updatePortfolio(index, 'link', e.target.value)} />
                            </div>
                          </div>
                          <div>
                            <label className="label">Description</label>
                            <textarea className="input-field bg-white dark:bg-slate-900 min-h-[80px]" placeholder="Describe your project, technologies used, etc..." value={item.description} onChange={e => updatePortfolio(index, 'description', e.target.value)} rows="3" />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {profileData.portfolio.length === 0 && (
                    <div className="text-center py-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl text-slate-400">
                      <Briefcase size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="font-medium">No portfolio projects added yet</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  type="submit" 
                  disabled={saving}
                  className="btn-primary min-w-[200px] flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Saving...
                    </>
                  ) : (
                    <>Update Profile</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
