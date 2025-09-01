import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    unique: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  program: {
    type: String,
    required: true
  },
  semester: {
    type: Number,
    required: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department'
  }
}, {
  timestamps: true
});

// Add cleanup middleware
studentSchema.pre('remove', async function(next) {
  try {
    // Remove the associated user
    await this.model('User').findByIdAndDelete(this.user);
    next();
  } catch (error) {
    next(error);
  }
});

// Add index options
studentSchema.index({ studentId: 1 }, { unique: true });

const Student = mongoose.model('Student', studentSchema);

// Ensure indexes are created
Student.createIndexes();

export default Student;