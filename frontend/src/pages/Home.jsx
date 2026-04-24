import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield, Rocket, Star } from 'lucide-react';
import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 md:px-12 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-indigo-100/50 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-purple-100/50 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
          <motion.div 
            className="lg:w-1/2 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-[0.2em]"
              >
                Built for Students, by Students
              </motion.span>
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-slate-100 leading-[1.1] mt-6 tracking-tighter">
                Turn your skills <br />
                into <span className="text-gradient">Earnings.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mt-8 max-w-xl leading-relaxed font-medium">
                The exclusive marketplace for college students to find freelance gigs, 
                build portfolios, and start their career while studying with zero commissions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/jobs" className="btn-primary py-4 px-10 text-lg shadow-2xl shadow-indigo-200">
                Browse Gigs
              </Link>
              <Link to="/register?role=client" className="btn-secondary py-4 px-10 text-lg">
                Hire a Student
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center font-bold text-xs text-slate-500 dark:text-slate-400">
                    S{i}
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                Joined by <span className="text-slate-900 dark:text-slate-100">500+ students</span> this week
              </p>
            </div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-200 border-8 border-white bg-white dark:bg-slate-900">
              <img 
                src="/freelancing_hero_illustration_1773298583293.png" 
                alt="Student Freelancing" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Floating Stats Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 md:-left-12 card glass !p-5 max-w-[240px] z-20"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                  <Rocket size={24} />
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-slate-100">₹2.4k+</p>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Student Payouts</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Ratings Card */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 card glass !p-4 z-20"
            >
              <div className="flex items-center gap-2">
                <div className="flex text-amber-500">
                  {[1, 2, 3, 4, 5].map(i => (
                    <span key={i}><Star size={14} fill="currentColor" /></span>
                  ))}
                </div>
                <span className="font-black text-slate-900 dark:text-slate-100">4.9/5</span>
              </div>
              <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase">Top Rated Platforms</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-6 overflow-hidden">
          <p className="text-center text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-8">Trusted by students from</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all">
             <span className="text-2xl font-black">IIT DELHI</span>
             <span className="text-2xl font-black">BITS PILANI</span>
             <span className="text-2xl font-black">NIT TRICHY</span>
             <span className="text-2xl font-black">VIT</span>
             <span className="text-2xl font-black">DTU</span>
          </div>
        </div>
      </div>

      {/* Features */}
      <section className="py-32 bg-slate-50 dark:bg-slate-950 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24 space-y-4">
                <span className="text-indigo-600 font-black text-sm uppercase tracking-widest">Why ProFree?</span>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Built for the next generation</h2>
                <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium">We've removed the barriers to entry, so you can focus on building your career.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Shield, title: "Escrow Payments", color: "indigo", desc: "Your money is safe. We hold payments and release them only when you're 100% satisfied with the work." },
                    { icon: Zap, title: "Real-time Chat", color: "purple", desc: "Collaborate seamlessly with your clients using our high-speed, built-in instant messaging system." },
                    { icon: Rocket, title: "Career Growth", color: "emerald", desc: "Build a rock-solid professional portfolio and get verified ratings to jumpstart your corporate career." }
                ].map((feat, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ y: -10 }}
                      className="card !p-10 card-hover group"
                    >
                        <div className={`w-16 h-16 rounded-[2rem] flex items-center justify-center mb-8 transform group-hover:rotate-12 transition-transform ${
                          feat.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 
                          feat.color === 'purple' ? 'bg-purple-50 text-purple-600' : 
                          'bg-emerald-50 text-emerald-600'
                        }`}>
                            <feat.icon size={32} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 mb-4">{feat.title}</h3>
                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{feat.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto card bg-gradient-premium !p-12 md:p-20 text-white text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to start earning?</h2>
            <p className="text-indigo-100 text-xl max-w-2xl mx-auto mb-10 font-medium italic">"The best way to predict the future is to create it. Start your journey today."</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="bg-white dark:bg-slate-900 text-indigo-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-indigo-50 transition-all shadow-2xl">
                Get Started Free
              </Link>
            </div>
          </div>
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white dark:bg-slate-900/10 rounded-full -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white dark:bg-slate-900/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100 dark:border-slate-800 text-center">
        <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">© 2026 ProFree Platform • Designed for Excellence</p>
      </footer>
    </div>
  );
};

export default Home;
