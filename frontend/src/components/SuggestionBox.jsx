import { useState } from 'react';
import axios from 'axios';
import { MessageSquarePlus, X, Send, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { AnimatePresence, motion } from 'framer-motion';

const SuggestionBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Find userId if logged in (from localStorage token if we have a decoded one, or just let backend handle if we don't pass if not required)
      const userStr = localStorage.getItem('userInfo');
      let userId = null;
      if (userStr) {
        userId = JSON.parse(userStr)._id;
      }
      
      await axios.post('/api/suggestions', { ...formData, userId });
      toast.success('Thank you for your feedback!');
      setIsOpen(false);
      setFormData({ title: '', message: '' });
    } catch (err) {
      toast.error('Failed to send suggestion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-indigo-600 text-white rounded-full shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-1 transition-all z-40 group flex flex-col items-center justify-center font-bold"
      >
        <MessageSquarePlus size={24} className="group-hover:scale-110 transition-transform" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 z-50 overflow-hidden"
          >
            <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><MessageSquarePlus size={18} /> Send Suggestion</h3>
              <button onClick={() => setIsOpen(false)} className="hover:bg-indigo-500 p-1 rounded-md transition-colors"><X size={18} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Have an idea to improve ProFree? Let us know!</p>
              
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1 block">Subject</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-medium text-sm text-slate-800 dark:text-slate-200"
                  placeholder="e.g. Add dark mode"
                  required
                />
              </div>
              
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1 block">Message</label>
                <textarea 
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 font-medium text-sm text-slate-800 dark:text-slate-200 resize-none"
                  placeholder="Describe your suggestion..."
                  required
                />
              </div>
              
              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-primary py-3 flex justify-center items-center gap-2 text-sm"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <><Send size={16} /> Submit Suggestion</>}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SuggestionBox;
