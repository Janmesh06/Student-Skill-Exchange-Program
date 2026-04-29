const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Booking = require('../models/Booking');

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
const createReview = asyncHandler(async (req, res) => {
  const { bookingId, rating, comment } = req.body;

  const booking = await Booking.findById(bookingId);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  // Ensure the user is the learner
  if (booking.learner.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized to review this session');
  }

  // Ensure session is completed
  if (booking.status !== 'Completed') {
    res.status(400);
    throw new Error('Can only review completed sessions');
  }

  const alreadyReviewed = await Review.findOne({ booking: bookingId });

  if (alreadyReviewed) {
    res.status(400);
    throw new Error('Session already reviewed');
  }

  const review = await Review.create({
    booking: bookingId,
    reviewer: req.user._id,
    mentor: booking.mentor,
    rating: Number(rating),
    comment
  });

  res.status(201).json(review);
});

// @desc    Get mentor reviews
// @route   GET /api/reviews/mentor/:mentorId
// @access  Public
const getMentorReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ mentor: req.params.mentorId })
    .populate('reviewer', 'name profilePhoto');

  res.status(200).json(reviews);
});

module.exports = {
  createReview,
  getMentorReviews
};
