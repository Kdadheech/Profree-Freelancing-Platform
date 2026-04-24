import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Users, Target, Zap, Eye, Code, Database, ShieldCheck, Server } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Kanak Dadheech',
      role: 'Frontend Developer',
      description: 'Responsible for designing and developing the user interface, ensuring a smooth and responsive user experience.',
      icon: Code,
      color: 'indigo'
    },
    {
      name: 'Kamal Sharma',
      role: 'Database Manager',
      description: 'Handled database design, data storage, and efficient data management for the platform.',
      icon: Database,
      color: 'emerald'
    },
    {
      name: 'Kashish Goyal',
      role: 'Testing & Quality Assurance',
      description: 'Ensured the platform is bug-free, reliable, and performs well through rigorous testing.',
      icon: ShieldCheck,
      color: 'amber'
    },
    {
      name: 'Jaiyesh Chaudhary',
      role: 'Backend Developer',
      description: 'Developed server-side logic, APIs, and handled authentication and system integration.',
      icon: Server,
      color: 'purple'
    }
  ];

  const features = [
    'User Authentication (Students & Clients)',
    'Project Posting and Bidding System',
    'Secure Communication',
    'Dashboard for Users',
    'Real-time Updates',
    'Responsive Design'
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/5 blur-3xl rounded-full -top-1/2 -z-10"></div>
        <div className="max-w-4xl mx-auto text-center z-10 relative">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-[0.2em]"
          >
            Final Year Project
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-slate-100 mt-6 tracking-tight"
          >
            About <span className="text-gradient">ProFree.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 dark:text-slate-400 mt-8 leading-relaxed font-medium mx-auto max-w-3xl"
          >
            <strong className="text-slate-800 dark:text-slate-200">ProFree</strong> is a student-focused freelancing platform designed to connect students with real-world project opportunities. The platform enables students to showcase their skills, gain practical experience, and earn while learning. It provides a seamless interface for clients to post projects and for students to bid, collaborate, and deliver high-quality work.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 pb-24">
        {/* Objective Section */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card !p-10 card-hover"
        >
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} />
            </div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-slate-100 mb-6">Project Objective</h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium mb-6">The main objective of ProFree is to empower students by providing them with a platform where they can:</p>
            <ul className="space-y-4">
                {['Find freelancing opportunities', 'Build real-world experience', 'Enhance their skills', 'Earn income while studying'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-bold">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div> {item}
                    </li>
                ))}
            </ul>
        </motion.div>

        {/* Vision & Features Section */}
        <div className="space-y-12">
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card bg-gradient-premium !p-10 text-white"
            >
                <div className="w-16 h-16 bg-white dark:bg-slate-900/20 rounded-2xl flex items-center justify-center mb-6">
                    <Eye size={32} />
                </div>
                <h3 className="text-3xl font-black mb-4">Our Vision</h3>
                <p className="text-indigo-50 font-medium text-lg italic">
                    "To create a trusted ecosystem where students can kickstart their freelancing journey and become industry-ready professionals."
                </p>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card !p-10"
            >
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Key Features</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {features.map((feat, i) => (
                        <div key={i} className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl font-bold text-sm text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                            {feat}
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
      </div>

      {/* Team Section */}
      <section className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-32">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 space-y-4">
                <span className="text-indigo-600 font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2">
                    <Users size={18} /> Development Team
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100">Meet the Creators</h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">This project has been carefully developed and architected as a final year project by our dedicated team.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {team.map((member, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="card !p-8 card-hover text-center relative overflow-hidden group"
                    >
                        <div className={`absolute top-0 left-0 w-full h-2 bg-${member.color}-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                        
                        <div className={`w-20 h-20 mx-auto rounded-full bg-${member.color}-50 text-${member.color}-600 flex items-center justify-center mb-6 border-4 border-${member.color}-100 transition-transform group-hover:scale-110 duration-500`}>
                            <member.icon size={32} />
                        </div>
                        
                        <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-2">{member.name}</h3>
                        <p className={`text-xs font-black uppercase tracking-widest text-${member.color}-500 mb-6 py-1 px-3 bg-${member.color}-50 inline-block rounded-full`}>
                            {member.role}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
                            {member.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100 dark:border-slate-800 text-center bg-slate-50 dark:bg-slate-950">
        <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">© 2026 ProFree Platform • Designed for Excellence</p>
      </footer>
    </div>
  );
};

export default About;
