const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  bio: { type: String, default: '' },
  contactInfo: { type: String, default: '' },
  profilePhoto: { type: String, default: '' },
  // Optional field if you want quick summary of skills on user model
  skillsToTeach: [{ type: String }],
  skillsToLearn: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
