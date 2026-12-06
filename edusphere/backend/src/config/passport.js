import passport from 'passport';
import GoogleStrategy from 'passport-google-oauth20';
import GitHubStrategy from 'passport-github2';

import { User } from '../models/index.js';

const GoogleOAuthStrategy = GoogleStrategy.Strategy;
const GitHubOAuthStrategy = GitHubStrategy.Strategy;

const BACKEND_URL = (process.env.BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '');

// ================= GOOGLE STRATEGY =================

if (
  process.env.GOOGLE_CLIENT_ID &&
  process.env.GOOGLE_CLIENT_SECRET
) {
  passport.use(
    new GoogleOAuthStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || `${BACKEND_URL}/api/auth/google/callback`,
        scope: ['profile', 'email']
      },

      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value;

          if (!email) {
            return done(
              new Error('Google email address not available'),
              null
            );
          }

          const normalizedEmail = email.toLowerCase();

          let user = await User.findOne({
            $or: [{ googleId: profile.id }, { email: normalizedEmail }]
          });

          if (user) {
            if (!user.googleId) {
              user.googleId = profile.id;
            }
            if (!user.avatar && profile.photos?.[0]?.value) {
              user.avatar = profile.photos[0].value;
            }
            user.lastActive = new Date();
            await user.save();
          } else {
            user = await User.create({
              name: profile.displayName || 'Google User',
              email: normalizedEmail,
              googleId: profile.id,
              authProvider: 'google',
              role: 'student',
              avatar: profile.photos?.[0]?.value
            });
          }

          return done(null, user);
        } catch (error) {
          console.error('GOOGLE STRATEGY ERROR:', error);
          return done(error, null);
        }
      }
    )
  );
}

// ================= GITHUB STRATEGY =================

if (
  process.env.GITHUB_CLIENT_ID &&
  process.env.GITHUB_CLIENT_SECRET
) {
  passport.use(
    new GitHubOAuthStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: process.env.GITHUB_CALLBACK_URL || `${BACKEND_URL}/api/auth/github/callback`,
        scope: ['user:email']
      },

      async (accessToken, refreshToken, profile, done) => {
        try {
          const rawEmail =
            profile.emails?.find((item) => item.primary && item.verified)?.value ||
            profile.emails?.find((item) => item.verified)?.value ||
            profile.emails?.[0]?.value ||
            profile._json?.email;

          const fallbackHandle = (profile.username || `github_${profile.id}`).toLowerCase();
          const normalizedEmail = (
            rawEmail || `${fallbackHandle}@users.noreply.github.com`
          ).trim().toLowerCase();

          let user = await User.findOne({
            $or: [{ githubId: profile.id }, { email: normalizedEmail }]
          });

          if (user) {
            if (!user.githubId) {
              user.githubId = profile.id;
            }
            if (!user.avatar && profile.photos?.[0]?.value) {
              user.avatar = profile.photos[0].value;
            }
            user.lastActive = new Date();
            await user.save();
          } else {
            user = await User.create({
              name:
                profile.displayName ||
                profile.username ||
                'GitHub User',
              email: normalizedEmail,
              githubId: profile.id,
              authProvider: 'github',
              role: 'student',
              avatar: profile.photos?.[0]?.value
            });
          }

          return done(null, user);
        } catch (error) {
          console.error('GITHUB STRATEGY ERROR:', error);
          return done(error, null);
        }
      }
    )
  );
}

export default passport;