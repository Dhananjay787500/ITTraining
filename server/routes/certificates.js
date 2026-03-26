const express = require('express');
const Certificate = require('../models/Certificate');
const Enrollment = require('../models/Enrollment');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Verify certificate by ID (public endpoint)
router.get('/verify/:certificateId', async (req, res) => {
  try {
    const { certificateId } = req.params;

    const certificate = await Certificate.findOne({ certificateId })
      .populate('student', 'name email phone')
      .populate('course', 'title domain type')
      .populate('enrollment', 'enrollmentDate grade');

    if (!certificate) {
      return res.status(404).json({ 
        message: 'Certificate not found',
        valid: false
      });
    }

    if (certificate.status === 'revoked') {
      return res.json({
        valid: false,
        message: 'Certificate has been revoked',
        certificate: {
          certificateId: certificate.certificateId,
          status: certificate.status
        }
      });
    }

    if (certificate.status === 'expired') {
      return res.json({
        valid: false,
        message: 'Certificate has expired',
        certificate: {
          certificateId: certificate.certificateId,
          status: certificate.status,
          issueDate: certificate.issueDate,
          completionDate: certificate.completionDate
        }
      });
    }

    // Update verification count and last verified date
    await Certificate.findByIdAndUpdate(certificate._id, {
      $inc: { verificationCount: 1 },
      lastVerified: new Date()
    });

    res.json({
      valid: true,
      message: 'Certificate is valid',
      certificate: {
        certificateId: certificate.certificateId,
        student: {
          name: certificate.student.name,
          email: certificate.student.email
        },
        course: {
          title: certificate.course.title,
          domain: certificate.course.domain,
          type: certificate.course.type
        },
        issueDate: certificate.issueDate,
        completionDate: certificate.completionDate,
        grade: certificate.grade,
        score: certificate.score,
        instructorSignature: certificate.instructorSignature,
        verificationCount: certificate.verificationCount + 1
      }
    });
  } catch (error) {
    console.error('Certificate verification error:', error);
    res.status(500).json({ message: 'Server error verifying certificate' });
  }
});

// Get all certificates (admin only)
router.get('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { page = 1, limit = 10, status, studentId, courseId } = req.query;
    
    // Build filter
    const filter = {};
    
    if (status) filter.status = status;
    if (studentId) filter.student = studentId;
    if (courseId) filter.course = courseId;

    const skip = (page - 1) * limit;
    
    const certificates = await Certificate.find(filter)
      .populate('student', 'name email phone')
      .populate('course', 'title domain type')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Certificate.countDocuments(filter);

    res.json({
      certificates,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get certificates error:', error);
    res.status(500).json({ message: 'Server error fetching certificates' });
  }
});

// Get user's certificates
router.get('/my', authenticateToken, async (req, res) => {
  try {
    const certificates = await Certificate.find({ student: req.user._id })
      .populate('course', 'title domain type')
      .sort({ createdAt: -1 });

    res.json({ certificates });
  } catch (error) {
    console.error('Get my certificates error:', error);
    res.status(500).json({ message: 'Server error fetching certificates' });
  }
});

// Create certificate (admin only)
router.post('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { enrollmentId, grade, score, instructorSignature, additionalInfo } = req.body;

    // Find enrollment
    const enrollment = await Enrollment.findById(enrollmentId)
      .populate('student', 'name email')
      .populate('course', 'title domain type');

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    if (enrollment.status !== 'completed') {
      return res.status(400).json({ message: 'Enrollment must be completed to issue certificate' });
    }

    // Check if certificate already exists
    const existingCertificate = await Certificate.findOne({ enrollment: enrollmentId });
    if (existingCertificate) {
      return res.status(400).json({ message: 'Certificate already issued for this enrollment' });
    }

    // Create certificate
    const certificate = new Certificate({
      student: enrollment.student._id,
      course: enrollment.course._id,
      enrollment: enrollmentId,
      completionDate: enrollment.completionDate || new Date(),
      grade,
      score,
      instructorSignature,
      additionalInfo
    });

    await certificate.save();

    // Update enrollment with certificate reference
    await Enrollment.findByIdAndUpdate(enrollmentId, {
      certificate: certificate._id
    });

    res.status(201).json({
      message: 'Certificate created successfully',
      certificate
    });
  } catch (error) {
    console.error('Create certificate error:', error);
    res.status(500).json({ message: 'Server error creating certificate' });
  }
});

// Update certificate (admin only)
router.put('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { status, grade, score, instructorSignature, additionalInfo } = req.body;
    const updateData = {};

    if (status) updateData.status = status;
    if (grade) updateData.grade = grade;
    if (score !== undefined) updateData.score = score;
    if (instructorSignature) updateData.instructorSignature = instructorSignature;
    if (additionalInfo !== undefined) updateData.additionalInfo = additionalInfo;

    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('student', 'name email')
     .populate('course', 'title domain type');

    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    res.json({
      message: 'Certificate updated successfully',
      certificate
    });
  } catch (error) {
    console.error('Update certificate error:', error);
    res.status(500).json({ message: 'Server error updating certificate' });
  }
});

// Revoke certificate (admin only)
router.patch('/:id/revoke', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { reason } = req.body;

    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'revoked',
        additionalInfo: reason || 'Certificate revoked by administrator'
      },
      { new: true }
    );

    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    res.json({
      message: 'Certificate revoked successfully',
      certificate
    });
  } catch (error) {
    console.error('Revoke certificate error:', error);
    res.status(500).json({ message: 'Server error revoking certificate' });
  }
});

// Get certificate by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id)
      .populate('student', 'name email phone')
      .populate('course', 'title domain type curriculum')
      .populate('enrollment', 'enrollmentDate progress grade');

    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    // Check permissions
    if (req.user.role !== 'admin' && certificate.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ certificate });
  } catch (error) {
    console.error('Get certificate error:', error);
    res.status(500).json({ message: 'Server error fetching certificate' });
  }
});

module.exports = router;
