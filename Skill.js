const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true }, // e.g., "React JS"
  description: { type: String, required: true },
  category: { type: String, required: true }, // e.g., "Web Development", "Data Science"
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Intermediate' },
  type: { type: String, enum: ['Teach', 'Learn'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
