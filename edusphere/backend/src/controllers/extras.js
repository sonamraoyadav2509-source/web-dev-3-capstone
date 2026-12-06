import mongoose from 'mongoose';
import {
  User,
  Quiz,
  Planner,
  Notification,
  Announcement,
  ForumPost,
  Review,
  Certificate,
  Course,
  Enrollment
} from '../models/index.js';

// ================= QUIZZES =================

export async function quizzes(req, res) {
  const items = await Quiz.find()
    .populate('course', 'title')
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 });

  const safeItems = items.map((quiz) => {
    const item = quiz.toObject();

    if (req.user.role === 'student') {
      item.questions = item.questions.map((question) => ({
        _id: question._id,
        question: question.question,
        options: question.options,
        marks: question.marks
      }));
    }

    return item;
  });

  res.json({ success: true, quizzes: safeItems });
}

export async function createQuiz(req, res) {
  const { title, courseId, questions } = req.body;

  if (!title?.trim() || !Array.isArray(questions) || !questions.length) {
    return res.status(400).json({
      message: 'Quiz title and questions are required'
    });
  }

  if (courseId) {
    if (!mongoose.isValidObjectId(courseId)) {
      return res.status(400).json({ message: 'Invalid course ID' });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (
      req.user.role !== 'admin' &&
      course.instructor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Access denied' });
    }
  }

  for (const question of questions) {
    const hasIndex = typeof question.correctIndex === 'number';
    const hasAnswer =
      question.correctAnswer &&
      Array.isArray(question.options) &&
      question.options.includes(question.correctAnswer);

    if (
      !question.question?.trim() ||
      !Array.isArray(question.options) ||
      question.options.length < 2 ||
      (!hasIndex && !hasAnswer)
    ) {
      return res.status(400).json({
        message: 'Each question needs text, options and a valid correct answer'
      });
    }
  }

  const quiz = await Quiz.create({
    title: title.trim(),
    course: courseId || undefined,
    questions,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Quiz created successfully',
    quiz
  });
}

export async function attemptQuiz(req, res) {
  const { answers } = req.body;

  if (!Array.isArray(answers)) {
    return res.status(400).json({
      message: 'Answers must be an array'
    });
  }

  const quiz = await Quiz.findById(req.params.id);

  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }

  let score = 0;
  let totalMarks = 0;

  const results = quiz.questions.map((question, index) => {
    const marks = question.marks || 1;
    const submitted = answers[index];

    const isCorrectByIndex =
      typeof question.correctIndex === 'number' &&
      Number(submitted) === Number(question.correctIndex);

    const submittedText =
      typeof submitted === 'number' && Array.isArray(question.options)
        ? question.options[submitted]
        : submitted;

    const isCorrectByText =
      question.correctAnswer !== undefined &&
      submittedText === question.correctAnswer;

    const correct = isCorrectByIndex || isCorrectByText;

    totalMarks += marks;
    if (correct) score += marks;

    return {
      question: question.question,
      selectedAnswer: submitted ?? null,
      correct,
      marks: correct ? marks : 0
    };
  });

  const xpEarned = score * 10;

  if (xpEarned > 0 && req.user?._id) {
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { xp: xpEarned }
    });
  }

  res.json({
    success: true,
    message: 'Quiz evaluated successfully',
    score,
    total: quiz.questions.length,
    totalMarks,
    xpEarned,
    percentage: totalMarks
      ? Math.round((score / totalMarks) * 100)
      : 0,
    results
  });
}

// ================= PLANNER =================

export async function planner(req, res) {
  const items = await Planner.find({ user: req.user._id }).sort({ date: 1 });

  res.json({ success: true, planner: items });
}

export async function createPlanner(req, res) {
  const { title, description, course, time, date } = req.body;

  if (!title?.trim()) {
    return res.status(400).json({
      message: 'Planner title is required'
    });
  }

  const parsedDate = date ? new Date(date) : undefined;

  if (date && Number.isNaN(parsedDate.getTime())) {
    return res.status(400).json({ message: 'Invalid date' });
  }

  const item = await Planner.create({
    user: req.user._id,
    title: title.trim(),
    description: description || course,
    course,
    time,
    date: parsedDate
  });

  res.status(201).json({
    success: true,
    message: 'Planner item created',
    item
  });
}

export async function updatePlanner(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid planner ID' });
  }

  const item = await Planner.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!item) {
    return res.status(404).json({ message: 'Planner item not found' });
  }

  for (const field of ['title', 'description', 'completed', 'done', 'date']) {
    if (req.body[field] !== undefined) {
      item[field] = req.body[field];
    }
  }

  await item.save();

  res.json({
    success: true,
    message: 'Planner updated',
    item
  });
}

// ================= NOTIFICATIONS =================

export async function notifications(req, res) {
  const items = await Notification.find({
    user: req.user._id
  }).sort({ createdAt: -1 });

  res.json({ success: true, notifications: items });
}

export async function readNotification(req, res) {
  const item = await Notification.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user._id
    },
    { read: true },
    { new: true }
  );

  if (!item) {
    return res.status(404).json({
      message: 'Notification not found'
    });
  }

  res.json({
    success: true,
    message: 'Notification marked as read',
    notification: item
  });
}

// ================= ANNOUNCEMENTS =================

export async function announcements(req, res) {
  const items = await Announcement.find()
    .populate('createdBy', 'name role')
    .sort({ createdAt: -1 });

  res.json({ success: true, announcements: items });
}

export async function createAnnouncement(req, res) {
  const { title, message } = req.body;

  if (!title?.trim() || !message?.trim()) {
    return res.status(400).json({
      message: 'Title and message are required'
    });
  }

  const item = await Announcement.create({
    title: title.trim(),
    message: message.trim(),
    createdBy: req.user._id
  });

  const students = await Enrollment.distinct('student');

  if (students.length) {
    await Notification.insertMany(
      students.map((user) => ({
        user,
        title: item.title,
        message: item.message
      }))
    );
  }

  res.status(201).json({
    success: true,
    message: 'Announcement published',
    announcement: item
  });
}

// ================= FORUM =================

export async function forum(req, res) {
  const posts = await ForumPost.find()
    .populate('author', 'name avatar role')
    .populate('replies.author', 'name avatar')
    .sort({ createdAt: -1 });

  res.json({ success: true, posts });
}

export async function createPost(req, res) {
  const title = req.body.title;
  const content = req.body.content || req.body.body;

  if (!title?.trim() || !content?.trim()) {
    return res.status(400).json({
      message: 'Post title and content are required'
    });
  }

  const post = await ForumPost.create({
    title: title.trim(),
    content: content.trim(),
    author: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Forum post created',
    post
  });
}

export async function replyPost(req, res) {
  const message = req.body.message || req.body.body;

  if (!message?.trim()) {
    return res.status(400).json({
      message: 'Reply message is required'
    });
  }

  const post = await ForumPost.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  post.replies.push({
    message: message.trim(),
    author: req.user._id
  });

  await post.save();

  res.json({
    success: true,
    message: 'Reply added',
    post
  });
}

// ================= REVIEWS =================

export async function reviews(req, res) {
  const filter = {};

  if (req.query.courseId) {
    if (!mongoose.isValidObjectId(req.query.courseId)) {
      return res.status(400).json({ message: 'Invalid course ID' });
    }

    filter.course = req.query.courseId;
  }

  const items = await Review.find(filter)
    .populate('student', 'name avatar')
    .populate('course', 'title')
    .sort({ createdAt: -1 });

  res.json({ success: true, reviews: items });
}

export async function createReview(req, res) {
  const { courseId, rating, comment } = req.body;

  const numericRating = Number(rating);

  if (
    !mongoose.isValidObjectId(courseId) ||
    !Number.isInteger(numericRating) ||
    numericRating < 1 ||
    numericRating > 5
  ) {
    return res.status(400).json({
      message: 'Valid course ID and rating between 1 and 5 are required'
    });
  }

  const enrolled = await Enrollment.exists({
    student: req.user._id,
    course: courseId
  });

  if (!enrolled) {
    return res.status(403).json({
      message: 'Enroll in the course before reviewing it'
    });
  }

  const review = await Review.findOneAndUpdate(
    {
      course: courseId,
      student: req.user._id
    },
    {
      rating: numericRating,
      comment: comment || ''
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true
    }
  );

  res.status(201).json({
    success: true,
    message: 'Review saved',
    review
  });
}

// ================= CERTIFICATES =================

export async function certificates(req, res) {
  const items = await Certificate.find({
    student: req.user._id
  })
    .populate('course', 'title')
    .sort({ createdAt: -1 });

  res.json({ success: true, certificates: items });
}

export async function issueCertificate(req, res) {
  if (!mongoose.isValidObjectId(req.params.courseId)) {
    return res.status(400).json({ message: 'Invalid course ID' });
  }

  const enrollment = await Enrollment.findOne({
    student: req.body.studentId || req.user._id,
    course: req.params.courseId
  });

  if (!enrollment || enrollment.progress < 100) {
    return res.status(400).json({
      message: 'Course must be completed before issuing a certificate'
    });
  }

  if (
    req.user.role === 'student' &&
    enrollment.student.toString() !== req.user._id.toString()
  ) {
    return res.status(403).json({ message: 'Access denied' });
  }

  const certificate = await Certificate.findOneAndUpdate(
    {
      student: enrollment.student,
      course: enrollment.course
    },
    {
      $setOnInsert: {
        certificateId: `EDU-${new mongoose.Types.ObjectId().toString()}`
      }
    },
    {
      new: true,
      upsert: true,
      runValidators: true
    }
  );

  res.status(201).json({
    success: true,
    message: 'Certificate issued or retrieved',
    certificate
  });
}