
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import path from 'path';
import passport from 'passport';

import { connectDB } from './config/db.js';
import api from './routes/api.js';

// Register Google and GitHub OAuth strategies
import './config/passport.js';

const app = express();

// ================= ENVIRONMENT VALIDATION =================

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing in backend/.env');
}

// ================= CORS CONFIGURATION =================

const allowedOrigins = (
  process.env.CLIENT_URL || 'http://localhost:5173'
)
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without an Origin header (Postman, etc.)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true
  })
);

// ================= BODY PARSERS =================

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// ================= PASSPORT =================

app.use(passport.initialize());

// ================= STATIC FILE ACCESS =================

// Uploaded PDFs and images
app.use(
  '/uploads',
  express.static(path.resolve('uploads'))
);

// ================= HEALTH CHECK =================

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    name: 'EduSphere API',
    message: 'Backend is running successfully'
  });
});

// ================= API ROUTES =================

app.use('/api', api);

// ================= 404 HANDLER =================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

// ================= GLOBAL ERROR HANDLER =================

app.use((err, req, res, next) => {
  console.error('Server Error:', err);

  // CORS error
  if (err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({
      success: false,
      message: 'CORS origin not allowed'
    });
  }

  // Multer upload error
  if (err.name === 'MulterError') {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  // File validation error
  if (err.message === 'Invalid file type') {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log('--------------------------------');
      console.log('EduSphere Backend Started');
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log('MongoDB: Connected');
      console.log('--------------------------------');
    });

  } catch (error) {
    console.error('Backend startup failed:', error.message);
    process.exit(1);
  }
}

startServer();

export default app;
