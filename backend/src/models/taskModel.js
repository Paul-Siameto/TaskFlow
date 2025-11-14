import mongoose from 'mongoose';

const taskSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      trim: true,
      maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: ['Work', 'School', 'Personal'],
      default: 'Personal',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    dueDate: {
      type: Date,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Create index for better query performance
taskSchema.index({ user: 1, isCompleted: 1, dueDate: 1 });

// Virtual for task status
taskSchema.virtual('status').get(function () {
  if (this.isCompleted) return 'Completed';
  if (this.dueDate && this.dueDate < new Date()) return 'Overdue';
  return 'Pending';
});

// Set completedAt when task is marked as completed
taskSchema.pre('save', function (next) {
  if (this.isModified('isCompleted') && this.isCompleted) {
    this.completedAt = Date.now();
  }
  next();
});

// Populate user data when querying tasks
taskSchema.pre(/^find/, function (next) {
  this.populate({
    path: 'user',
    select: 'name email',
  });
  next();
});

export default mongoose.model('Task', taskSchema);
