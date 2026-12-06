import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import passport from 'passport';
import { User } from '../models/index.js';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const tokenFor = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

const userResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  xp: user.xp
});

// ================= SIGNUP =================

export async function signup(req, res) {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({
      message: 'Name, email and password are required'
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      message: 'Password must contain at least 6 characters'
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existing = await User.findOne({
    email: normalizedEmail
  });

  if (existing) {
    return res.status(409).json({
      message: 'Email already registered'
    });
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: await bcrypt.hash(password, 10),
    authProvider: 'local',
    role: 'student'
  });

  res.status(201).json({
    message: 'Registration successful',
    token: tokenFor(user._id),
    user: userResponse(user)
  });
}

// ================= LOGIN =================

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: 'Email and password are required'
    });
  }

  const user = await User.findOne({
    email: email.trim().toLowerCase()
  }).select('+password');

  if (
    !user ||
    !user.password ||
    !(await bcrypt.compare(password, user.password))
  ) {
    return res.status(401).json({
      message: 'Incorrect email or password'
    });
  }

  user.lastActive = new Date();
  await user.save();

  res.json({
    message: 'Login successful',
    token: tokenFor(user._id),
    user: userResponse(user)
  });
}

// ================= GOOGLE LOGIN =================

export function googleLogin(req, res, next) {
  if (!process.env.GOOGLE_CLIENT_ID) {
    return res.status(503).json({
      message: 'Google OAuth is not configured'
    });
  }

  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false
  })(req, res, next);
}

export function googleCallback(req, res, next) {
  passport.authenticate(
    'google',
    { session: false },
    (error, user, info) => {
      if (error || !user) {
        console.error('GOOGLE AUTH ERROR:', error || info);
        return res.redirect(
          `${FRONTEND_URL}/login?error=google_auth_failed`
        );
      }

      const token = tokenFor(user._id);

      return res.redirect(
        `${FRONTEND_URL}/auth/callback?token=${encodeURIComponent(token)}`
      );
    }
  )(req, res, next);
}

// ================= GITHUB LOGIN =================

export function githubLogin(req, res, next) {
  if (!process.env.GITHUB_CLIENT_ID) {
    return res.status(503).json({
      message: 'GitHub OAuth is not configured'
    });
  }

  passport.authenticate('github', {
    scope: ['user:email'],
    session: false
  })(req, res, next);
}

export function githubCallback(req, res, next) {
  passport.authenticate(
    'github',
    { session: false },
    (error, user, info) => {
      if (error || !user) {
        console.error('GITHUB AUTH ERROR:', error || info);
        return res.redirect(
          `${FRONTEND_URL}/login?error=github_auth_failed`
        );
      }

      const token = tokenFor(user._id);

      return res.redirect(
        `${FRONTEND_URL}/auth/callback?token=${encodeURIComponent(token)}`
      );
    }
  )(req, res, next);
}

// ================= CURRENT USER =================

export async function me(req, res) {
  res.json({
    user: userResponse(req.user)
  });
}