const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Skill = require('./models/Skill');

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skill_exchange', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    // Create a mock user 1
    const user1 = await User.create({
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password,
      role: 'student',
      bio: 'Final year CS student passionate about frontend development.',
      profilePhoto: 'https://i.pravatar.cc/150?u=alice1'
    });

    // Create a mock user 2
    const user2 = await User.create({
      name: 'Bob Smith',
      email: 'bob@example.com',
      password,
      role: 'student',
      bio: 'Data Science enthusiast with 3 years of Python experience.',
      profilePhoto: 'https://i.pravatar.cc/150?u=bob2'
    });

    // Add skills
    await Skill.create({
      user: user1._id,
      title: 'React JS & Tailwind',
      description: 'I can teach you how to build modern, responsive web apps using React and Tailwind CSS.',
      category: 'Web Development',
      level: 'Expert',
      type: 'Teach'
    });

    await Skill.create({
      user: user1._id,
      title: 'Machine Learning Basics',
      description: 'Looking to learn the basics of ML using Python and Scikit-learn for my final year project.',
      category: 'Data Science',
      level: 'Beginner',
      type: 'Learn'
    });

    await Skill.create({
      user: user2._id,
      title: 'Python Data Analysis',
      description: 'I can help you understand Pandas, NumPy, and basic Machine Learning algorithms.',
      category: 'Data Science',
      level: 'Expert',
      type: 'Teach'
    });
    
    await Skill.create({
      user: user2._id,
      title: 'UI/UX Design',
      description: 'I want to learn Figma and design principles to make my apps look better.',
      category: 'Design',
      level: 'Beginner',
      type: 'Learn'
    });

    console.log('Seed data added successfully! Added 2 users and 4 skills.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDB();
