import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { LayoutDashboard, Briefcase, Clock, CheckCircle, PlusCircle, TrendingUp, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('/api/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchOrders();
  }, [user]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-20">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-20">
      <div className="card text-center max-w-md">
        <h2 className="text-2xl font-black mb-4">Access Denied</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6 font-medium">Please login to view your personal dashboard.</p>
        <Link to="/login" className="btn-primary inline-block">Login Now</Link>
      </div>
    </div>
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <Navbar />
      
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-5xl font-black text-slate-900 dark:text-slate-100 flex items-center tracking-tight"
                >
                    <div className="p-3 bg-indigo-600 rounded-2xl mr-4 text-white shadow-lg shadow-indigo-100">
                        <LayoutDashboard size={32} />
                    </div>
                    Dashboard
                </motion.h1>
                <p className="text-slate-500 dark:text-slate-400 mt-3 font-bold text-lg">Welcome back, <span className="text-indigo-600">{user.name}</span>!</p>
            </div>
            {user.role === 'client' && (
                <Link to="/post-job" className="btn-primary flex items-center justify-center gap-2 group">
                    <PlusCircle size={22} className="group-hover:rotate-90 transition-transform" /> 
                    Post a Project
                </Link>
            )}
        </div>

        {/* Stats Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
            {[
                { label: "Active Projects", value: orders.filter(o => o.status === 'active').length, icon: Clock, color: "indigo" },
                { label: "Completed", value: orders.filter(o => o.status === 'completed').length, icon: CheckCircle, color: "emerald" },
                { label: "Total Earnings", value: `₹${orders.reduce((acc, curr) => acc + curr.amount, 0)}`, icon: IndianRupee, color: "amber" },
                { label: "Growth Rate", value: "+12.5%", icon: TrendingUp, color: "purple" }
            ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  variants={item}
                  className="card group overflow-hidden relative"
                >
                    <div className="flex items-center space-x-6 relative z-10">
                        <div className={`p-4 bg-${stat.color === 'amber' ? 'amber' : stat.color === 'emerald' ? 'emerald' : stat.color === 'purple' ? 'purple' : 'indigo'}-50 rounded-2xl text-${stat.color === 'amber' ? 'amber' : stat.color === 'emerald' ? 'emerald' : stat.color === 'purple' ? 'purple' : 'indigo'}-600 group-hover:scale-110 transition-transform duration-500`}>
                            <stat.icon size={28} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest">{stat.label}</p>
                            <p className="text-3xl font-black text-slate-900 dark:text-slate-100">{stat.value}</p>
                        </div>
                    </div>
                    {/* Background blob */}
                    <div className={`absolute -right-4 -bottom-4 w-24 h-24 bg-${stat.color === 'amber' ? 'amber' : stat.color === 'emerald' ? 'emerald' : stat.color === 'purple' ? 'purple' : 'indigo'}-50/50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
                </motion.div>
            ))}
        </motion.div>

        {/* Recent Orders Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card !p-0 overflow-hidden shadow-2xl shadow-slate-200/50"
        >
            <div className="px-8 py-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/30">
                <div>
                   <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Recent Projects</h3>
                   <p className="text-slate-400 text-sm font-medium">Monitor your ongoing and past collaborations</p>
                </div>
                <button className="text-indigo-600 font-black text-sm hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Full History →
                </button>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                        <tr>
                            <th className="px-8 py-5">Project Focus</th>
                            <th className="px-8 py-5">{user.role === 'student' ? 'Client Partner' : 'Student Talent'}</th>
                            <th className="px-8 py-5">Budget Value</th>
                            <th className="px-8 py-5">Workflow Status</th>
                            <th className="px-8 py-5 text-right">Operations</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                        {loading ? (
                            <tr><td colSpan="5" className="px-8 py-20 text-center">
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                                    <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Syncing Data...</p>
                                </div>
                            </td></tr>
                        ) : orders.length > 0 ? (
                            orders.map(order => (
                                <tr key={order._id} className="hover:bg-indigo-50/30 transition-colors group">
                                    <td className="px-8 py-7">
                                        <p className="font-black text-slate-900 dark:text-slate-100 text-lg group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{order.job.title}</p>
                                        <p className="text-[10px] text-slate-400 font-black uppercase mt-1 tracking-widest">ID: #{order._id.slice(-6)}</p>
                                    </td>
                                    <td className="px-8 py-7 font-bold text-slate-600 dark:text-slate-400">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-black uppercase">
                                                {(user.role === 'student' ? order.client.name : order.student.name)[0]}
                                            </div>
                                            {user.role === 'student' ? order.client.name : order.student.name}
                                        </div>
                                    </td>
                                    <td className="px-8 py-7">
                                        <span className="font-black text-slate-900 dark:text-slate-100 bg-slate-100 px-3 py-1.5 rounded-lg">₹{order.amount}</span>
                                    </td>
                                    <td className="px-8 py-7">
                                        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                                            order.status === 'active' ? 'bg-indigo-600 text-white' : 'bg-emerald-500 text-white'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-7 text-right">
                                        <Link to={`/order/${order._id}`} className="btn-secondary !py-2 !px-4 text-xs uppercase tracking-widest">Manage</Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="5" className="px-8 py-32 text-center">
                                <div className="max-w-xs mx-auto space-y-6">
                                    <div className="w-20 h-20 bg-slate-100 rounded-3xl mx-auto flex items-center justify-center text-slate-300">
                                        <Briefcase size={40} />
                                    </div>
                                    <div>
                                        <p className="text-slate-900 dark:text-slate-100 font-black text-xl mb-2">No Projects Yet</p>
                                        <p className="text-slate-400 font-medium">Your freelance journey starts with your first gig.</p>
                                    </div>
                                    <Link to="/jobs" className="btn-primary inline-block w-full">Browse Marketplace</Link>
                                </div>
                            </td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
