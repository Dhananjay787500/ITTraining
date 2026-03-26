const express = require('express');
const User = require('../models/User');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get all students (admin only)
router.get('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    
    // Build filter
    const filter = { role: 'student' };
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    if (status === 'active') {
      filter.isActive = true;
    } else if (status === 'inactive') {
      filter.isActive = false;
    }

    const skip = (page - 1) * limit;
    
    const students = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(filter);

    res.json({
      students,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Server error fetching students' });
  }
});

// Get student by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const studentId = req.params.id;
    
    // Check if user is admin or the student themselves
    if (req.user.role !== 'admin' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const student = await User.findById(studentId).select('-password');
    
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Get student's enrollments
    const enrollments = await Enrollment.find({ student: studentId })
      .populate('course', 'title domain type duration price')
      .sort({ createdAt: -1 });

    res.json({
      student,
      enrollments
    });
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({ message: 'Server error fetching student' });
  }
});

// Update student (admin only)
router.put('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { name, phone, isActive } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;

    const student = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({
      message: 'Student updated successfully',
      student
    });
  } catch (error) {
    console.error('Update student error:', error);
    res.status(500).json({ message: 'Server error updating student' });
  }
});

// Delete student (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const student = await User.findByIdAndDelete(req.params.id);

    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Also delete related enrollments
    await Enrollment.deleteMany({ student: req.params.id });

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Delete student error:', error);
    res.status(500).json({ message: 'Server error deleting student' });
  }
});

// Get student dashboard data
router.get('/:id/dashboard', authenticateToken, async (req, res) => {
  try {
    const studentId = req.params.id;
    
    // Check if user is admin or the student themselves
    if (req.user.role !== 'admin' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Get enrollment statistics
    const totalEnrollments = await Enrollment.countDocuments({ student: studentId });
    const activeEnrollments = await Enrollment.countDocuments({ 
      student: studentId, 
      status: 'active' 
    });
    const completedEnrollments = await Enrollment.countDocuments({ 
      student: studentId, 
      status: 'completed' 
    });

    // Get recent enrollments
    const recentEnrollments = await Enrollment.find({ student: studentId })
      .populate('course', 'title domain type thumbnail')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get progress data
    const enrollmentsWithProgress = await Enrollment.find({ 
      student: studentId, 
      status: { $in: ['active', 'completed'] } 
    })
    .populate('course', 'title')
    .select('progress status course completionDate');

    res.json({
      statistics: {
        totalEnrollments,
        activeEnrollments,
        completedEnrollments
      },
      recentEnrollments,
      progressData: enrollmentsWithProgress
    });
  } catch (error) {
    console.error('Get student dashboard error:', error);
    res.status(500).json({ message: 'Server error fetching student dashboard' });
  }
});

module.exports = router;
