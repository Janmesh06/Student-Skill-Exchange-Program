const asyncHandler = require('express-async-handler');
const Booking = require('../models/Booking');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { mentor, skill, date, time, notes } = req.body;

  if (!mentor || !skill || !date || !time) {
    res.status(400);
    throw new Error('Please add all fields');
  }

  const booking = await Booking.create({
    learner: req.user._id,
    mentor,
    skill,
    date,
    time,
    notes
  });

  res.status(201).json(booking);
});

// @desc    Get user's bookings (both as learner and mentor)
// @route   GET /api/bookings
// @access  Private
const getBookings = asyncHandler(async (req, res) => {
  const bookingsAsLearner = await Booking.find({ learner: req.user._id })
    .populate('mentor', 'name email profilePhoto')
    .populate('skill', 'title type');

  const bookingsAsMentor = await Booking.find({ mentor: req.user._id })
    .populate('learner', 'name email profilePhoto')
    .populate('skill', 'title type');

  res.status(200).json({ bookingsAsLearner, bookingsAsMentor });
});

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private
const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  // Ensure user is the mentor for accepting/rejecting
  if (booking.mentor.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('Not authorized to update this booking');
  }

  booking.status = status;
  const updatedBooking = await booking.save();

  res.status(200).json(updatedBooking);
});

module.exports = {
  createBooking,
  getBookings,
  updateBookingStatus
};
