
import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: false,
    select: false
  },
  googleId: {
    type: String,
    sparse: true,
    unique: true
  },
  githubId: {
    type: String,
    sparse: true,
    unique: true
  },
  authProvider: {
    type: String,
    enum: ['local', 'google', 'github'],
    default: 'local'
  },
  role: {
    type: String,
    enum: ['student', 'admin', 'instructor'],
    default: 'student'
  },
  avatar: String,
  bio: String,
  xp: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastActive: Date,
  completedCourses: { type: Number, default: 0 }
}, { timestamps: true });

const courseSchema = new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: String,
  thumbnail: String,
  instructor: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lessons: [{
    title: String,
    content: String,
    videoUrl: String,
    duration: Number
  }],
  published: { type: Boolean, default: true }
}, { timestamps: true });

const enrollmentSchema = new Schema({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  completedLessons: [{
    type: Number
  }],
  progress: { type: Number, default: 0 },
  enrolledAt: { type: Date, default: Date.now }
}, { timestamps: true });

enrollmentSchema.index(
  { student: 1, course: 1 },
  { unique: true }
);

const resourceSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  fileUrl: { type: String, required: true },
  publicId: String,
  fileType: String,
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course'
  },
  uploadedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

const assignmentSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  dueDate: Date,
  totalMarks: { type: Number, default: 100 },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

const submissionSchema = new Schema({
  assignment: {
    type: Schema.Types.ObjectId,
    ref: 'Assignment',
    required: true
  },
  student: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  answer: { type: String, required: true },
  fileUrl: String,
  marks: Number,
  feedback: String,
  status: {
    type: String,
    enum: ['submitted', 'graded'],
    default: 'submitted'
  },
  submittedAt: { type: Date, default: Date.now }
}, { timestamps: true });

submissionSchema.index(
  { assignment: 1, student: 1 },
  { unique: true }
);

const quizSchema = new Schema({
  title: { type: String, required: true },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course'
  },
  questions: [{
    question: String,
    options: [String],
    correctAnswer: String,
    marks: Number
  }],
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

const notificationSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  title: String,
  message: String,
  read: { type: Boolean, default: false }
}, { timestamps: true });

const announcementSchema = new Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

const forumSchema = new Schema({
  title: String,
  content: String,
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  replies: [{
    message: String,
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

const reviewSchema = new Schema({
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course'
  },
  student: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  rating: { type: Number, min: 1, max: 5 },
  comment: String
}, { timestamps: true });

const certificateSchema = new Schema({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course'
  },
  certificateId: { type: String, unique: true }
}, { timestamps: true });

const plannerSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  title: String,
  description: String,
  date: Date,
  completed: { type: Boolean, default: false }
}, { timestamps: true });

export const User = models.User || model('User', userSchema);
export const Course = models.Course || model('Course', courseSchema);
export const Enrollment = models.Enrollment || model('Enrollment', enrollmentSchema);
export const Resource = models.Resource || model('Resource', resourceSchema);
export const Assignment = models.Assignment || model('Assignment', assignmentSchema);
export const Submission = models.Submission || model('Submission', submissionSchema);
export const Quiz = models.Quiz || model('Quiz', quizSchema);
export const Notification = models.Notification || model('Notification', notificationSchema);
export const Announcement = models.Announcement || model('Announcement', announcementSchema);
export const ForumPost = models.ForumPost || model('ForumPost', forumSchema);
export const Review = models.Review || model('Review', reviewSchema);
export const Certificate = models.Certificate || model('Certificate', certificateSchema);
export const Planner = models.Planner || model('Planner', plannerSchema);
