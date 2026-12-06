import { Router } from 'express';

import { protect, allowRoles } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

import * as auth from '../controllers/auth.js';
import * as courses from '../controllers/courses.js';
import * as resources from '../controllers/resources.js';
import * as assignments from '../controllers/assignments.js';
import * as dashboard from '../controllers/dashboard.js';
import * as extras from '../controllers/extras.js';

const r = Router();

// ================= AUTH =================

r.post('/auth/signup', auth.signup);
r.post('/auth/login', auth.login);
r.get('/auth/me', protect, auth.me);

r.get('/auth/google', auth.googleLogin);
r.get('/auth/google/callback', auth.googleCallback);

r.get('/auth/github', auth.githubLogin);
r.get('/auth/github/callback', auth.githubCallback);


// ================= DASHBOARDS =================

r.get(
  '/dashboard/me',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  dashboard.studentDashboard
);

r.get(
  '/admin/dashboard',
  protect,
  allowRoles('admin'),
  dashboard.adminDashboard
);

r.get(
  '/analytics/me',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  dashboard.studentDashboard
);


// ================= COURSES =================

r.get('/courses', courses.listCourses);

r.get(
  '/admin/courses',
  protect,
  allowRoles('admin', 'instructor'),
  courses.adminCourses
);

r.post(
  '/courses',
  protect,
  allowRoles('admin', 'instructor'),
  courses.createCourse
);

r.put(
  '/courses/:id',
  protect,
  allowRoles('admin', 'instructor'),
  courses.updateCourse
);

r.delete(
  '/courses/:id',
  protect,
  allowRoles('admin'),
  courses.deleteCourse
);

r.post(
  '/courses/:id/enroll',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  courses.enroll
);

r.get(
  '/enrollments/me',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  courses.myCourses
);

r.post(
  '/courses/:courseId/progress',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  courses.markLesson
);


// ================= RESOURCES =================

r.get(
  '/resources',
  protect,
  resources.resources
);

r.post(
  '/resources',
  protect,
  allowRoles('admin', 'instructor'),
  upload.single('file'),
  resources.createResource
);

r.delete(
  '/resources/:id',
  protect,
  allowRoles('admin', 'instructor'),
  resources.deleteResource
);


// ================= ASSIGNMENTS =================

r.get(
  '/assignments',
  protect,
  assignments.assignments
);

r.post(
  '/assignments',
  protect,
  allowRoles('admin', 'instructor'),
  assignments.createAssignment
);

r.post(
  '/assignments/:id/submit',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  assignments.submitAssignment
);

r.get(
  '/submissions',
  protect,
  allowRoles('admin', 'instructor'),
  assignments.submissions
);

r.put(
  '/submissions/:id/grade',
  protect,
  allowRoles('admin', 'instructor'),
  assignments.grade
);


// ================= QUIZZES =================

r.get(
  '/quizzes',
  protect,
  extras.quizzes
);

r.post(
  '/quizzes',
  protect,
  allowRoles('admin', 'instructor'),
  extras.createQuiz
);

r.post(
  '/quizzes/:id/attempt',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  extras.attemptQuiz
);


// ================= PLANNER =================

r.get(
  '/planner',
  protect,
  extras.planner
);

r.post(
  '/planner',
  protect,
  extras.createPlanner
);

r.put(
  '/planner/:id',
  protect,
  extras.updatePlanner
);


// ================= NOTIFICATIONS =================

r.get(
  '/notifications',
  protect,
  extras.notifications
);

r.put(
  '/notifications/:id/read',
  protect,
  extras.readNotification
);


// ================= ANNOUNCEMENTS =================

r.get(
  '/announcements',
  protect,
  extras.announcements
);

r.post(
  '/announcements',
  protect,
  allowRoles('admin', 'instructor'),
  extras.createAnnouncement
);


// ================= FORUM =================

r.get(
  '/forum',
  protect,
  extras.forum
);

r.post(
  '/forum',
  protect,
  extras.createPost
);

r.post(
  '/forum/:id/replies',
  protect,
  extras.replyPost
);


// ================= REVIEWS =================

r.get(
  '/reviews',
  protect,
  extras.reviews
);

r.post(
  '/reviews',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  extras.createReview
);


// ================= CERTIFICATES =================

r.get(
  '/certificates',
  protect,
  allowRoles('student', 'admin', 'instructor'),
  extras.certificates
);

r.post(
  '/certificates/:courseId',
  protect,
  allowRoles('admin', 'instructor'),
  extras.issueCertificate
);

export default r;