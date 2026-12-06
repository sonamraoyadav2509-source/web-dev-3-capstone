# EduSphere — Smart Learning Management System

A full-stack MERN LMS starter built for the Full Stack Development Capstone. Includes a premium dark UI, student/admin roles, course CRUD, enrollment, progress, resources, assignment submission/grading, quizzes with instant scoring and XP, planner, discussion forum, notifications, announcements, analytics, reviews and completion certificates.

## Tech stack
- React + Vite + React Router + Recharts
- Node.js + Express REST API
- MongoDB + Mongoose
- JWT authentication, bcrypt password hashing, role-based access

## Run locally
1. Install Node.js LTS and MongoDB (local) or create a MongoDB Atlas database.
2. Backend: `cd backend`, `npm install`, copy `.env.example` to `.env`, set `MONGO_URI` and a strong `JWT_SECRET`.
3. Seed sample courses and demo admin: `npm run seed` (admin email `admin@edusphere.demo`, password `Admin123!`).
4. Start API: `npm run dev` (http://localhost:5000). Health check: http://localhost:5000/api/health
5. Frontend in a new terminal: `cd frontend`, `npm install`, `npm run dev` (http://localhost:5173).
6. Optional frontend API URL: create `frontend/.env` with `VITE_API_URL=http://localhost:5000/api`.

## Demo flow
- Create a student account or sign in as the seeded admin.
- Browse courses and enroll.
- Student: mark lesson progress via API (course lesson completion route), submit assignment, take quiz, add planner sessions and discussion posts.
- Admin: open `/admin` to create/edit/delete courses. Admin can also create assignments, quizzes, resources and announcements through REST endpoints.

## API overview
Auth: `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`
Courses: `GET /api/courses`, `GET /api/admin/courses`, `POST /api/courses`, `PUT /api/courses/:id`, `DELETE /api/courses/:id`, `POST /api/courses/:id/enroll`, `GET /api/enrollments/me`, `POST /api/courses/:courseId/progress`
Assignments: `GET/POST /api/assignments`, `POST /api/assignments/:id/submit`, `GET /api/submissions`, `PUT /api/submissions/:id/grade`
Quizzes: `GET/POST /api/quizzes`, `POST /api/quizzes/:id/attempt`
Other: resources, planner, notifications, announcements, forum, reviews, certificates, analytics.

## Deployment
- Backend: Render Web Service. Root directory `backend`, build command `npm install`, start command `npm start`. Add `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
- Frontend: Render Static Site or Vercel. Root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`. Set `VITE_API_URL` to the deployed backend API URL ending in `/api`.
- MongoDB Atlas: use a database user and allow your deployment service to connect. Avoid exposing database credentials in frontend variables.

## Notes
This is a feature-rich starter implementation. For a final production release, add stronger file upload storage (Cloudinary/S3), email verification/password reset, rate limiting, audit logging, certificate PDF generation, richer admin grading screens, and tests. Some feature endpoints are implemented and ready to connect to UI expansions.
