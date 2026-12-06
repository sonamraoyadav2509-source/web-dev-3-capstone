
import mongoose from 'mongoose';

import {
  Assignment,
  Submission,
  Enrollment,
  Course
} from '../models/index.js';

// ================= GET ASSIGNMENTS =================

export async function assignments(req, res) {
  let filter = {};

  if (req.user.role === 'student') {
    const enrollments = await Enrollment.find({
      student: req.user._id
    }).select('course');

    const courseIds = enrollments.map(item => item.course);

    filter.course = { $in: courseIds };
  } else if (req.user.role === 'instructor') {
    const courses = await Course.find({
      instructor: req.user._id
    }).select('_id');

    filter.course = {
      $in: courses.map(item => item._id)
    };
  }

  const items = await Assignment.find(filter)
    .populate('course', 'title')
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    assignments: items
  });
}

// ================= CREATE ASSIGNMENT =================

export async function createAssignment(req, res) {
  const {
    title,
    description,
    courseId,
    dueDate,
    totalMarks
  } = req.body;

  if (!title?.trim() || !description?.trim() || !courseId) {
    return res.status(400).json({
      message: 'Title, description and courseId are required'
    });
  }

  if (!mongoose.isValidObjectId(courseId)) {
    return res.status(400).json({
      message: 'Invalid course ID'
    });
  }

  const course = await Course.findById(courseId);

  if (!course) {
    return res.status(404).json({
      message: 'Course not found'
    });
  }

  if (
    req.user.role !== 'admin' &&
    course.instructor.toString() !== req.user._id.toString()
  ) {
    return res.status(403).json({
      message: 'You cannot create assignments for this course'
    });
  }

  const marks = totalMarks === undefined
    ? 100
    : Number(totalMarks);

  if (!Number.isFinite(marks) || marks <= 0) {
    return res.status(400).json({
      message: 'Total marks must be greater than zero'
    });
  }

  const parsedDueDate = dueDate ? new Date(dueDate) : undefined;

  if (dueDate && Number.isNaN(parsedDueDate.getTime())) {
    return res.status(400).json({
      message: 'Invalid due date'
    });
  }

  const assignment = await Assignment.create({
    title: title.trim(),
    description: description.trim(),
    course: courseId,
    dueDate: parsedDueDate,
    totalMarks: marks,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Assignment created successfully',
    assignment
  });
}

// ================= SUBMIT ASSIGNMENT =================

export async function submitAssignment(req, res) {
  const { id } = req.params;
  const { answer, fileUrl } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      message: 'Invalid assignment ID'
    });
  }

  if (!answer?.trim() && !fileUrl) {
    return res.status(400).json({
      message: 'Provide an answer or file URL'
    });
  }

  const assignment = await Assignment.findById(id);

  if (!assignment) {
    return res.status(404).json({
      message: 'Assignment not found'
    });
  }

  const enrollment = await Enrollment.findOne({
    student: req.user._id,
    course: assignment.course
  });

  if (!enrollment) {
    return res.status(403).json({
      message: 'You must enroll in this course first'
    });
  }

  if (
    assignment.dueDate &&
    new Date() > assignment.dueDate
  ) {
    return res.status(400).json({
      message: 'Assignment submission deadline has passed'
    });
  }

  const submission = await Submission.findOneAndUpdate(
    {
      assignment: assignment._id,
      student: req.user._id
    },
    {
      $set: {
        answer: answer?.trim() || '',
        fileUrl: fileUrl || undefined,
        submittedAt: new Date(),
        status: 'submitted',
        marks: undefined,
        feedback: undefined
      },
      $setOnInsert: {
        assignment: assignment._id,
        student: req.user._id
      }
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
    message: 'Assignment submitted successfully',
    submission
  });
}

// ================= VIEW SUBMISSIONS =================

export async function submissions(req, res) {
  let assignmentIds = null;

  if (req.user.role === 'instructor') {
    const courses = await Course.find({
      instructor: req.user._id
    }).select('_id');

    const courseIds = courses.map(course => course._id);

    const assignmentsList = await Assignment.find({
      course: { $in: courseIds }
    }).select('_id');

    assignmentIds = assignmentsList.map(item => item._id);
  }

  const filter = assignmentIds
    ? { assignment: { $in: assignmentIds } }
    : {};

  const items = await Submission.find(filter)
    .populate('student', 'name email')
    .populate({
      path: 'assignment',
      populate: { path: 'course', select: 'title instructor' }
    })
    .sort({ submittedAt: -1 });

  res.json({
    success: true,
    submissions: items
  });
}

// ================= GRADE SUBMISSION =================

export async function grade(req, res) {
  const { id } = req.params;
  const { marks, feedback } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      message: 'Invalid submission ID'
    });
  }

  const numericMarks = Number(marks);

  if (!Number.isFinite(numericMarks) || numericMarks < 0) {
    return res.status(400).json({
      message: 'Valid marks are required'
    });
  }

  const submission = await Submission.findById(id)
    .populate({
      path: 'assignment',
      populate: { path: 'course' }
    });

  if (!submission) {
    return res.status(404).json({
      message: 'Submission not found'
    });
  }

  const course = submission.assignment?.course;

  if (!course) {
    return res.status(404).json({
      message: 'Related course not found'
    });
  }

  if (
    req.user.role !== 'admin' &&
    course.instructor.toString() !== req.user._id.toString()
  ) {
    return res.status(403).json({
      message: 'You cannot grade this submission'
    });
  }

  if (numericMarks > submission.assignment.totalMarks) {
    return res.status(400).json({
      message: `Marks cannot exceed ${submission.assignment.totalMarks}`
    });
  }

  submission.marks = numericMarks;
  submission.feedback = feedback || '';
  submission.status = 'graded';

  await submission.save();

  res.json({
    success: true,
    message: 'Submission graded successfully',
    submission
  });
}
