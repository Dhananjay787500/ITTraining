const express = require('express');
const Joi = require('joi');
const Course = require('../models/Course');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Validation schemas
const courseSchema = Joi.object({
  title: Joi.string().required().max(200),
  description: Joi.string().required().max(2000),
  domain: Joi.string().valid('Data Science', 'Web Development', 'AI/ML', 'Cybersecurity', 'Cloud Computing', 'Other').required(),
  type: Joi.string().valid('On-Job Training', 'Workshop', 'Internship').required(),
  duration: Joi.object({
    value: Joi.number().required(),
    unit: Joi.string().valid('weeks', 'months', 'days').required()
  }).required(),
  price: Joi.number().required().min(0),
  curriculum: Joi.array().items(Joi.object({
    module: Joi.string().required(),
    topics: Joi.array().items(Joi.string()),
    duration: Joi.string()
  })),
  outcomes: Joi.array().items(Joi.string()),
  prerequisites: Joi.array().items(Joi.string()),
  mode: Joi.string().valid('Online', 'Offline', 'Hybrid'),
  maxStudents: Joi.number().min(1),
  instructor: Joi.object({
    name: Joi.string(),
    bio: Joi.string(),
    experience: Joi.string()
  })
});

// Get all courses (public)
router.get('/', async (req, res) => {
  try {
    const { domain, type, mode, page = 1, limit = 10, search } = req.query;
    
    // Build filter
    const filter = { isActive: true };
    
    if (domain) filter.domain = domain;
    if (type) filter.type = type;
    if (mode) filter.mode = mode;
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (page - 1) * limit;
    
    const courses = await Course.find(filter)
      .select('-curriculum -instructor')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Course.countDocuments(filter);

    res.json({
      courses,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ message: 'Server error fetching courses' });
  }
});

// Get course by ID
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (!course.isActive && req.user?.role !== 'admin') {
      return res.status(404).json({ message: 'Course not available' });
    }

    res.json({ course });
  } catch (error) {
    console.error('Get course error:', error);
    res.status(500).json({ message: 'Server error fetching course' });
  }
});

// Create new course (admin only)
router.post('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { error } = courseSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const course = new Course(req.body);
    await course.save();

    res.status(201).json({
      message: 'Course created successfully',
      course
    });
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ message: 'Server error creating course' });
  }
});

// Update course (admin only)
router.put('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { error } = courseSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({
      message: 'Course updated successfully',
      course
    });
  } catch (error) {
    console.error('Update course error:', error);
    res.status(500).json({ message: 'Server error updating course' });
  }
});

// Delete course (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    console.error('Delete course error:', error);
    res.status(500).json({ message: 'Server error deleting course' });
  }
});

// Get course domains
router.get('/domains/list', async (req, res) => {
  try {
    const domains = await Course.distinct('domain', { isActive: true });
    res.json({ domains });
  } catch (error) {
    console.error('Get domains error:', error);
    res.status(500).json({ message: 'Server error fetching domains' });
  }
});

// Get featured courses
router.get('/featured/list', async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true })
      .sort({ 'rating.average': -1, currentEnrollments: -1 })
      .limit(6)
      .select('-curriculum -instructor');

    res.json({ courses });
  } catch (error) {
    console.error('Get featured courses error:', error);
    res.status(500).json({ message: 'Server error fetching featured courses' });
  }
});

module.exports = router;
