
import {
  User,
  Course,
  Enrollment,
  Submission,
  Assignment
} from '../models/index.js';

// ================= STUDENT DASHBOARD =================

export async function studentDashboard(req, res) {
  const userId = req.user._id;

  const [
    enrollments,
    submissions,
    user
  ] = await Promise.all([
    Enrollment.find({ student: userId })
      .populate('course', 'title thumbnail category lessons'),

    Submission.find({ student: userId })
      .populate('assignment', 'title totalMarks dueDate'),

    User.findById(userId)
  ]);

  const totalCourses = enrollments.length;

  const completedCourses = enrollments.filter(
    item => item.progress >= 100
  ).length;

  const averageProgress = totalCourses
    ? Math.round(
        enrollments.reduce(
          (sum, item) => sum + item.progress,
          0
        ) / totalCourses
      )
    : 0;

  const graded = submissions.filter(
    item => item.status === 'graded'
  );

  res.json({
    success: true,

    student: {
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      xp: user.xp,
      streak: user.streak,
      completedCourses: user.completedCourses
    },

    statistics: {
      totalCourses,
      completedCourses,
      averageProgress,
      totalAssignments: submissions.length,
      gradedAssignments: graded.length,
      pendingAssignments: submissions.length - graded.length
    },

    enrolledCourses: enrollments,
    submissions
  });
}

// ================= ADMIN DASHBOARD =================

export async function adminDashboard(req, res) {

  const [
    totalStudents,
    totalInstructors,
    totalAdmins,
    totalCourses,
    publishedCourses,
    totalEnrollments,
    totalAssignments,
    totalSubmissions,
    pendingSubmissions,
    recentUsers,
    recentCourses
  ] = await Promise.all([

    User.countDocuments({ role: 'student' }),

    User.countDocuments({ role: 'instructor' }),

    User.countDocuments({ role: 'admin' }),

    Course.countDocuments(),

    Course.countDocuments({ published: true }),

    Enrollment.countDocuments(),

    Assignment.countDocuments(),

    Submission.countDocuments(),

    Submission.countDocuments({ status: 'submitted' }),

    User.find()
      .select('name email role createdAt')
      .sort({ createdAt: -1 })
      .limit(5),

    Course.find()
      .populate('instructor', 'name')
      .sort({ createdAt: -1 })
      .limit(5)
  ]);

  res.json({
    success: true,
    message: 'Admin dashboard data fetched successfully',

    statistics: {
      totalStudents,
      totalInstructors,
      totalAdmins,
      totalCourses,
      publishedCourses,
      totalEnrollments,
      totalAssignments,
      totalSubmissions,
      pendingSubmissions
    },

    recentUsers,
    recentCourses
  });
}
