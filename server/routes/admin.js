const express = require('express');
const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Certificate = require('../models/Certificate');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get dashboard statistics
router.get('/dashboard', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    // Get basic statistics
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalCourses = await Course.countDocuments({ isActive: true });
    const totalEnrollments = await Enrollment.countDocuments();
    const totalCertificates = await Certificate.countDocuments();

    // Get active statistics
    const activeStudents = await User.countDocuments({ 
      role: 'student', 
      isActive: true 
    });
    const activeEnrollments = await Enrollment.countDocuments({ 
      status: 'active' 
    });

    // Get recent data
    const recentEnrollments = await Enrollment.find()
      .populate('student', 'name email')
      .populate('course', 'title')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentCertificates = await Certificate.find()
      .populate('student', 'name')
      .populate('course', 'title')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get course performance
    const coursePerformance = await Course.aggregate([
      {
        $lookup: {
          from: 'enrollments',
          localField: '_id',
          foreignField: 'course',
          as: 'enrollments'
        }
      },
      {
        $project: {
          title: 1,
          domain: 1,
          type: 1,
          totalEnrollments: { $size: '$enrollments' },
          activeEnrollments: {
            $size: {
              $filter: {
                input: '$enrollments',
                cond: { $eq: ['$$this.status', 'active'] }
              }
            }
          },
          completedEnrollments: {
            $size: {
              $filter: {
                input: '$enrollments',
                cond: { $eq: ['$$this.status', 'completed'] }
              }
            }
          }
        }
      },
      { $sort: { totalEnrollments: -1 } },
      { $limit: 10 }
    ]);

    // Get domain distribution
    const domainDistribution = await Course.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$domain',
          count: { $sum: 1 },
          totalEnrollments: {
            $sum: '$currentEnrollments'
          }
        }
      },
      { $sort: { count: -1 } }
    ]);

    // Get monthly enrollment trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrends = await Enrollment.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          month: {
            $concat: [
              { $toString: '$_id.year' },
              '-',
              { $toString: { $ifNull: ['$_id.month', 0] } }
            ]
          },
          count: 1
        }
      },
      { $sort: { month: 1 } }
    ]);

    // Get revenue data
    const revenueData = await Enrollment.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$paymentAmount' },
          collectedRevenue: { $sum: '$paidAmount' },
          pendingRevenue: {
            $sum: { $subtract: ['$paymentAmount', '$paidAmount'] }
          }
        }
      }
    ]);

    res.json({
      statistics: {
        totalStudents,
        totalCourses,
        totalEnrollments,
        totalCertificates,
        activeStudents,
        activeEnrollments
      },
      recentEnrollments,
      recentCertificates,
      coursePerformance,
      domainDistribution,
      monthlyTrends,
      revenue: revenueData[0] || {
        totalRevenue: 0,
        collectedRevenue: 0,
        pendingRevenue: 0
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error fetching dashboard data' });
  }
});

// Get system health
router.get('/health', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    // Database connection status
    const dbStatus = await mongoose.connection.db.admin().ping();
    
    // Get collection statistics
    const collections = await mongoose.connection.db.listCollections().toArray();
    const collectionStats = {};

    for (const collection of collections) {
      const stats = await mongoose.connection.db.collection(collection.name).stats();
      collectionStats[collection.name] = {
        count: stats.count,
        size: stats.size,
        avgObjSize: stats.avgObjSize
      };
    }

    res.json({
      database: {
        status: 'connected',
        collections: collectionStats
      },
      server: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        nodeVersion: process.version
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Health check error:', error);
    res.status(500).json({ message: 'Server error during health check' });
  }
});

// Get analytics data
router.get('/analytics', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    
    let dateFormat;
    switch (period) {
      case 'day':
        dateFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
        break;
      case 'week':
        dateFormat = { $dateToString: { format: '%Y-%U', date: '$createdAt' } };
        break;
      case 'month':
      default:
        dateFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
        break;
    }

    // Enrollment trends
    const enrollmentTrends = await Enrollment.aggregate([
      {
        $group: {
          _id: dateFormat,
          count: { $sum: 1 },
          revenue: { $sum: '$paymentAmount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Course popularity
    const coursePopularity = await Course.aggregate([
      {
        $lookup: {
          from: 'enrollments',
          localField: '_id',
          foreignField: 'course',
          as: 'enrollments'
        }
      },
      {
        $project: {
          title: 1,
          domain: 1,
          enrollmentCount: { $size: '$enrollments' },
          revenue: { $sum: '$enrollments.paymentAmount' }
        }
      },
      { $sort: { enrollmentCount: -1 } },
      { $limit: 10 }
    ]);

    // Student engagement
    const studentEngagement = await Enrollment.aggregate([
      {
        $group: {
          _id: '$student',
          enrollmentCount: { $sum: 1 },
          avgProgress: { $avg: '$progress' },
          completedCourses: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'student'
        }
      },
      { $unwind: '$student' },
      {
        $project: {
          studentName: '$student.name',
          studentEmail: '$student.email',
          enrollmentCount: 1,
          avgProgress: { $round: ['$avgProgress', 2] },
          completedCourses: 1
        }
      },
      { $sort: { enrollmentCount: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      enrollmentTrends,
      coursePopularity,
      studentEngagement
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ message: 'Server error fetching analytics' });
  }
});

module.exports = router;
