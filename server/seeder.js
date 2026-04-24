require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Job = require('./models/Job');
const connectDB = require('./config/db');

const importData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Job.deleteMany();

    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@profree.com',
        password: 'password123',
        role: 'admin',
      },
      {
        name: 'Student Freelancer',
        email: 'student@profree.com',
        password: 'password123',
        role: 'student',
        skills: ['React', 'Node.js', 'Tailwind'],
        bio: 'Tech enthusiast and full-stack developer.',
      },
      {
        name: 'Client User',
        email: 'client@profree.com',
        password: 'password123',
        role: 'client',
      }
    ]);

    const client = users.find(u => u.role === 'client');

    await Job.create([
      {
        title: 'Build a Portfolio Website',
        description: 'Need a simple React portfolio with Tailwind.',
        client: client._id,
        budget: 50,
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        category: 'Web Design',
        skillsRequired: ['React', 'CSS'],
      },
      {
        title: 'Logo for New Startup',
        description: 'Looking for a minimalist logo design.',
        client: client._id,
        budget: 30,
        deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        category: 'Graphics',
        skillsRequired: ['Illustrator', 'Design'],
      }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
