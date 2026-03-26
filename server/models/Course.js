const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Course description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  domain: {
    type: String,
    required: [true, 'Domain is required'],
    enum: ['Data Science', 'Web Development', 'AI/ML', 'Cybersecurity', 'Cloud Computing', 'Other']
  },
  type: {
    type: String,
    required: [true, 'Course type is required'],
    enum: ['On-Job Training', 'Workshop', 'Internship']
  },
  duration: {
    value: {
      type: Number,
      required: [true, 'Duration value is required']
    },
    unit: {
      type: String,
      enum: ['weeks', 'months', 'days'],
      required: [true, 'Duration unit is required']
    }
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  curriculum: [{
    module: {
      type: String,
      required: true
    },
    topics: [String],
    duration: String
  }],
  outcomes: [String],
  prerequisites: [String],
  mode: {
    type: String,
    enum: ['Online', 'Offline', 'Hybrid'],
    default: 'Online'
  },
  maxStudents: {
    type: Number,
    default: 30
  },
  currentEnrollments: {
    type: Number,
    default: 0
  },
  thumbnail: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  instructor: {
    name: String,
    bio: String,
    experience: String
  }
}, {
  timestamps: true
});

// Index for search functionality
courseSchema.index({ title: 'text', description: 'text', domain: 'text' });

module.exports = mongoose.model('Course', courseSchema);
