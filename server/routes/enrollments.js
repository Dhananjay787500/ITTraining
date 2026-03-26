const express = require('express');
const Joi = require('joi');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Validation schemas
const enrollmentSchema = Joi.object({
  courseId: Joi.string().required(),
  paymentAmount: Joi.number().required().min(0),
  notes: Joi.string().max(1000).optional()
});

// Create new enrollment
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { error } = enrollmentSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { courseId, paymentAmount, notes } = req.body;
    const studentId = req.user._id;

    // Check if course exists and is active
    const course = await Course.findById(courseId);
    if (!course || !course.isActive) {
      return res.status(404).json({ message: 'Course not found or not available' });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({ 
      student: studentId, 
      course: courseId 
    });
    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Check course capacity
    if (course.currentEnrollments >= course.maxStudents) {
      return res.status(400).json({ message: 'Course is full' });
    }

    // Create enrollment
    const enrollment = new Enrollment({
      student: studentId,
      course: courseId,
      paymentAmount,
      notes
    });

    await enrollment.save();

    // Update course enrollment count
    await Course.findByIdAndUpdate(courseId, {
      $inc: { currentEnrollments: 1 }
    });

    // Populate course details for response
    await enrollment.populate('course', 'title domain type duration price');

    res.status(201).json({
      message: 'Enrollment successful',
      enrollment
    });
  } catch (error) {
    console.error('Create enrollment error:', error);
    res.status(500).json({ message: 'Server error creating enrollment' });
  }
});

// Get all enrollments (admin only)
router.get('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { page = 1, limit = 10, status, paymentStatus, courseId } = req.query;
    
    // Build filter
    const filter = {};
    
    if (status) filter.status = status;
    if (paymentStatus) filter.paymentStatus = paymentStatus;
    if (courseId) filter.course = courseId;

    const skip = (page - 1) * limit;
    
    const enrollments = await Enrollment.find(filter)
      .populate('student', 'name email phone')
      .populate('course', 'title domain type price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Enrollment.countDocuments(filter);

    res.json({
      enrollments,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get enrollments error:', error);
    res.status(500).json({ message: 'Server error fetching enrollments' });
  }
});

// Get user's enrollments
router.get('/my', authenticateToken, async (req, res) => {
  try {
    const { status } = req.query;
    
    const filter = { student: req.user._id };
    if (status) filter.status = status;

    const enrollments = await Enrollment.find(filter)
      .populate('course', 'title domain type duration price thumbnail instructor')
      .sort({ createdAt: -1 });

    res.json({ enrollments });
  } catch (error) {
    console.error('Get my enrollments error:', error);
    res.status(500).json({ message: 'Server error fetching enrollments' });
  }
});

// Get enrollment by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('student', 'name email phone')
      .populate('course');

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    // Check permissions
    if (req.user.role !== 'admin' && enrollment.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ enrollment });
  } catch (error) {
    console.error('Get enrollment error:', error);
    res.status(500).json({ message: 'Server error fetching enrollment' });
  }
});

// Update enrollment (admin only)
router.put('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { status, paymentStatus, paidAmount, progress, grade, notes } = req.body;
    const updateData = {};

    if (status) updateData.status = status;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;
    if (paidAmount !== undefined) updateData.paidAmount = paidAmount;
    if (progress !== undefined) updateData.progress = progress;
    if (grade) updateData.grade = grade;
    if (notes !== undefined) updateData.notes = notes;

    // Set completion date if status is completed
    if (status === 'completed') {
      updateData.completionDate = new Date();
    }

    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('student', 'name email')
     .populate('course', 'title');

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    res.json({
      message: 'Enrollment updated successfully',
      enrollment
    });
  } catch (error) {
    console.error('Update enrollment error:', error);
    res.status(500).json({ message: 'Server error updating enrollment' });
  }
});

// Delete enrollment (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    // Update course enrollment count
    await Course.findByIdAndUpdate(enrollment.course, {
      $inc: { currentEnrollments: -1 }
    });

    res.json({ message: 'Enrollment deleted successfully' });
  } catch (error) {
    console.error('Delete enrollment error:', error);
    res.status(500).json({ message: 'Server error deleting enrollment' });
  }
});

// Update enrollment progress
router.patch('/:id/progress', authenticateToken, async (req, res) => {
  try {
    const { progress } = req.body;

    if (progress < 0 || progress > 100) {
      return res.status(400).json({ message: 'Progress must be between 0 and 100' });
    }

    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    // Check permissions
    if (req.user.role !== 'admin' && enrollment.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    enrollment.progress = progress;
    if (progress === 100) {
      enrollment.status = 'completed';
      enrollment.completionDate = new Date();
    }

    await enrollment.save();

    res.json({
      message: 'Progress updated successfully',
      enrollment
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ message: 'Server error updating progress' });
  }
});

module.exports = router;
