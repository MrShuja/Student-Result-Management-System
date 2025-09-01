import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  semester: {
    type: Number,
    required: true
  },
  totalMarks: {
    type: Number,
    required: true,
    min: 0
  },
  obtainedMarks: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: function(value) {
        return value <= this.totalMarks;
      },
      message: 'Obtained marks cannot be greater than total marks'
    }
  },
  grade: {
    type: String,
    enum: ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'],
    default: function() {
      const percentage = (this.obtainedMarks / this.totalMarks) * 100;
      return calculateGrade(percentage);
    }
  },
  credits: {
    type: Number,
    required: true,
    min: 1,
    max: 6
  }
}, {
  timestamps: true
});

// Function to calculate grade based on percentage
function calculateGrade(percentage) {
  if (percentage >= 95) return 'A+';
  if (percentage >= 90) return 'A';
  if (percentage >= 85) return 'A-';
  if (percentage >= 80) return 'B+';
  if (percentage >= 75) return 'B';
  if (percentage >= 70) return 'B-';
  if (percentage >= 65) return 'C+';
  if (percentage >= 60) return 'C';
  if (percentage >= 55) return 'C-';
  if (percentage >= 50) return 'D+';
  if (percentage >= 45) return 'D';
  return 'F';
}

// Pre-save middleware to automatically calculate grade
resultSchema.pre('save', function(next) {
  if (this.totalMarks && this.obtainedMarks) {
    const percentage = (this.obtainedMarks / this.totalMarks) * 100;
    this.grade = calculateGrade(percentage);
  }
  next();
});

export default mongoose.model('Result', resultSchema);