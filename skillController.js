const asyncHandler = require('express-async-handler');
const Skill = require('../models/Skill');

// @desc    Get all skills (can filter by type e.g., Teach or Learn)
// @route   GET /api/skills
// @access  Public
const getSkills = asyncHandler(async (req, res) => {
  const query = {};
  if (req.query.type) {
    query.type = req.query.type;
  }
  if (req.query.search) {
    query.title = { $regex: req.query.search, $options: 'i' };
  }
  
  const skills = await Skill.find(query).populate('user', 'name email profilePhoto');
  res.status(200).json(skills);
});

// @desc    Get a single skill
// @route   GET /api/skills/:id
// @access  Public
const getSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id).populate('user', 'name email bio profilePhoto');
  if (skill) {
    res.status(200).json(skill);
  } else {
    res.status(404);
    throw new Error('Skill not found');
  }
});

// @desc    Create a skill
// @route   POST /api/skills
// @access  Private
const createSkill = asyncHandler(async (req, res) => {
  const { title, description, category, level, type } = req.body;

  if (!title || !description || !category || !type) {
    res.status(400);
    throw new Error('Please add all required fields');
  }

  const skill = await Skill.create({
    user: req.user._id,
    title,
    description,
    category,
    level,
    type
  });

  res.status(201).json(skill);
});

// @desc    Update skill
// @route   PUT /api/skills/:id
// @access  Private
const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);

  if (!skill) {
    res.status(404);
    throw new Error('Skill not found');
  }

  // Make sure the logged in user matches the skill user
  if (skill.user.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized');
  }

  const updatedSkill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.status(200).json(updatedSkill);
});

// @desc    Delete skill
// @route   DELETE /api/skills/:id
// @access  Private
const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);

  if (!skill) {
    res.status(404);
    throw new Error('Skill not found');
  }

  if (skill.user.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized');
  }

  await skill.deleteOne();

  res.status(200).json({ id: req.params.id, message: 'Skill removed' });
});

module.exports = {
  getSkills,
  getSkill,
  createSkill,
  updateSkill,
  deleteSkill
};
