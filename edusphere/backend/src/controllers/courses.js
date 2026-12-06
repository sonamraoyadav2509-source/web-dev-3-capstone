
import mongoose from 'mongoose';
import {
  Course,
  Enrollment,
  User
} from '../models/index.js';

// ================= LIST COURSES =================

export async function listCourses(req, res) {
  const courses = await Course.find({ published: true })
    .populate('instructor', 'name email avatar')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: courses.length,
    courses
  });
}

// ================= ADMIN / INSTRUCTOR COURSES =================

export async function adminCourses(req, res) {
  const filter = req.user.role === 'admin'
    ? {}
    : { instructor: req.user._id };

  const courses = await Course.find(filter)
    .populate('instructor', 'name email')
    .sort({ createdAt: -1 });

  res.json({ success: true, courses });
}

// ================= CREATE COURSE =================

export async function createCourse(req, res) {
  const { title, description, category, thumbnail, lessons, published } = req.body;

  if (!title?.trim() || !description?.trim()) {
    return res.status(400).json({
      message: 'Course title and description are required'
    });
  }

  const course = await Course.create({
    title: title.trim(),
    description: description.trim(),
    category,
    thumbnail,
    lessons: Array.isArray(lessons) ? lessons : [],
    published: published ?? true,
    instructor: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Course created successfully',
    course
  });
}

// ================= UPDATE COURSE =================

export async function updateCourse(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid course ID' });
  }

  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  if (
    req.user.role !== 'admin' &&
    course.instructor.toString() !== req.user._id.toString()
  ) {
    return res.status(403).json({
      message: 'You cannot update this course'
    });
  }

  const allowedFields = [
    'title',
    'description',
    'category',
    'thumbnail',
    'lessons',
    'published'
  ];

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      course[field] = req.body[field];
    }
  }

  await course.save();

  res.json({
    success: true,
    message: 'Course updated successfully',
    course
  });
}

// ================= DELETE COURSE =================

export async function deleteCourse(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid course ID' });
  }

  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  if (
    req.user.role !== 'admin' &&
    course.instructor.toString() !== req.user._id.toString()
  ) {
    return res.status(403).json({
      message: 'You cannot delete this course'
    });
  }

  await Promise.all([
    Enrollment.deleteMany({ course: course._id }),
    course.deleteOne()
  ]);

  res.json({
    success: true,
    message: 'Course deleted successfully'
  });
}

// ================= ENROLL IN COURSE =================

export async function enroll(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid course ID' });
  }

  const course = await Course.findOne({
    _id: req.params.id,
    published: true
  });

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  const existing = await Enrollment.findOne({
    student: req.user._id,
    course: course._id
  });

  if (existing) {
    return res.status(409).json({
      message: 'You are already enrolled in this course'
    });
  }

  const enrollment = await Enrollment.create({
    student: req.user._id,
    course: course._id
  });

  res.status(201).json({
    success: true,
    message: 'Course enrollment successful',
    enrollment
  });
}

// ================= MY ENROLLED COURSES =================

export async function myCourses(req, res) {
  const enrollments = await Enrollment.find({
    student: req.user._id
  })
    .populate('course')
    .sort({ enrolledAt: -1 });

  res.json({
    success: true,
    enrollments
  });
}

// ================= MARK LESSON COMPLETE =================

export async function markLesson(req, res) {
  const { courseId } = req.params;
  const lessonIndex = Number(req.body.lessonIndex);

  if (!mongoose.isValidObjectId(courseId)) {
    return res.status(400).json({ message: 'Invalid course ID' });
  }

  if (!Number.isInteger(lessonIndex) || lessonIndex < 0) {
    return res.status(400).json({
      message: 'A valid lessonIndex is required'
    });
  }

  const course = await Course.findById(courseId);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  if (lessonIndex >= course.lessons.length) {
    return res.status(400).json({
      message: 'Lesson does not exist'
    });
  }

  const enrollment = await Enrollment.findOne({
    student: req.user._id,
    course: courseId
  });

  if (!enrollment) {
    return res.status(403).json({
      message: 'Enroll in this course first'
    });
  }

  const alreadyCompleted = enrollment.completedLessons
    .some(index => index === lessonIndex);

  if (alreadyCompleted) {
    return res.json({
      success: true,
      message: 'Lesson already completed',
      progress: enrollment.progress
    });
  }

  const previousProgress = enrollment.progress;

  enrollment.completedLessons.push(lessonIndex);

  const totalLessons = course.lessons.length;

  enrollment.progress = totalLessons
    ? Math.round(
        (enrollment.completedLessons.length / totalLessons) * 100
      )
    : 0;

  await enrollment.save();

  await User.findByIdAndUpdate(req.user._id, {
    $inc: { xp: 10 }
  });

  if (previousProgress < 100 && enrollment.progress === 100) {
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { completedCourses: 1 }
    });
  }

  res.json({
    success: true,
    message: 'Lesson marked as completed',
    progress: enrollment.progress,
    xpEarned: 10
  });
}
