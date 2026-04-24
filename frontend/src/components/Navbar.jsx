import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Bell, Moon, Sun } from 'lucide-react';
import axios from 'axios';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isDark, setIsDark] = useState(false);
  const [profileCompletion, setProfileCompletion] = useState(null);

  useEffect(() => {
    // Check dark mode
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        try {
          const { data } = await axios.get('http://localhost:5000/api/users/profile');
          let score = 0;
          if (data.name) score += 20;
          if (data.email) score += 20;
          if (data.profilePhoto) score += 15;
          if (data.bio) score += 15;
          if (data.skills && data.skills.length > 0) score += 10;
          if (data.education && data.education.length > 0) score += 10;
          if (data.resume) score += 10;
          setProfileCompletion(score);
        } catch (error) {
          console.error("Failed to fetch profile info:", error);
        }
      }
    };
    fetchProfile();
  }, [user]);

  const toggleDarkMode = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-4 px-6 md:px-12 flex justify-between items-center sticky top-0 z-50 transition-colors duration-200">
      <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 tracking-tight">
        ProFree<span className="text-gray-900 dark:text-gray-100">.</span>
      </Link>

      <div className="hidden md:flex space-x-8 items-center font-medium text-gray-600 dark:text-gray-300">
        <Link to="/jobs" className="hover:text-indigo-600 dark:hover:text-indigo-400">Browse Gigs</Link>
        {user?.role === 'client' && <Link to="/post-job" className="hover:text-indigo-600 dark:hover:text-indigo-400">Post a Job</Link>}
        <Link to="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400">Dashboard</Link>
        <Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400">About Us</Link>
      </div>

      <div className="flex items-center space-x-4">
        <button 
          onClick={toggleDarkMode}
          className="p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-gray-800"
          title="Toggle Dark Mode"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {user ? (
          <>
            <button className="p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400">
              <Bell size={20} />
            </button>
            <div className="flex items-center space-x-3 border-l border-gray-200 dark:border-gray-700 pl-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role}</p>
                {profileCompletion !== null && (
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-1">Profile: {profileCompletion}%</p>
                )}
              </div>
              <Link to="/profile" className="relative group">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700 overflow-hidden">
                  {user.profilePhoto ? (
                    <img src={user.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User size={20} />
                  )}
                </div>
                {profileCompletion !== null && profileCompletion < 100 && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                )}
              </Link>
              <button 
                onClick={logout}
                className="p-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </>
        ) : (
          <div className="space-x-4">
            <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">Login</Link>
            <Link to="/register" className="btn-primary">Join Now</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
