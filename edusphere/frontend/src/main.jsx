
import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import {
  Profile,
  SettingsPage,
  PrivacySecurity,
  HelpSupport
} from './pages/Pages';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate
} from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';
import { api } from './services/api';

import Layout from './components/Layout';

import {
  Dashboard,
  Courses,
  MyLearning,
  Assignments,
  Quizzes,
  Planner,
  Forum,
  Notifications,
  Analytics,
  Admin,
} from './pages/Pages';

import './styles.css';


// ================= PROTECTED ROUTE =================

function Guard({ children }) {
  const { user } = useAuth();

  return user
    ? children
    : <Navigate to="/login" replace />;
}


// ================= GOOGLE CALLBACK =================

function GoogleCallback() {
  const { completeGoogleLogin } = useAuth();
  const nav = useNavigate();

  const [message, setMessage] = React.useState(
    'Completing Google sign-in...'
  );

  React.useEffect(() => {
    let active = true;

    async function finishLogin() {
      const params = new URLSearchParams(
        window.location.search
      );

      const token = params.get('token');
      const error = params.get('error');

      if (!token || error) {
        nav('/login?error=google_auth_failed', {
          replace: true
        });
        return;
      }

      try {
        await completeGoogleLogin(token);

        if (active) {
          nav('/', { replace: true });
        }

      } catch (error) {
        console.error(
          'Google authentication failed:',
          error
        );

        if (active) {
          setMessage(
            'Google login failed. Please try again.'
          );

          nav('/login?error=google_auth_failed', {
            replace: true
          });
        }
      }
    }

    finishLogin();

    return () => {
      active = false;
    };

  }, [completeGoogleLogin, nav]);

  return (
    <div className="auth-screen">
      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-logo-icon">✦</div>
          <h2>EduSphere</h2>
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}


// ================= LOGIN / SIGNUP PAGE =================

function AuthPage({ signup = false }) {

  const {
    login,
    signup: register
  } = useAuth();

  const nav = useNavigate();

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);


  // Email Login / Signup

  async function submit(e) {
    e.preventDefault();

    setBusy(true);
    setError('');

    try {
      if (signup) {
        await register({
          name,
          email,
          password
        });
      } else {
        await login({
          email,
          password
        });
      }

      nav('/');

    } catch (e) {
      setError(
        e.response?.data?.message ||
        'Could not connect to API. Please start the backend.'
      );

    } finally {
      setBusy(false);
    }
  }


  // Google / GitHub Login

  function socialLogin(provider) {
    setError('');

    window.location.assign(
      `${api.defaults.baseURL}/auth/${provider.toLowerCase()}`
    );
  }


  return (
    <div className="auth-screen">

      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />
      <div className="auth-grid" />


      {/* LEFT SECTION */}

      <section className="auth-left">

        <div className="auth-logo">
          <div className="auth-logo-icon">✦</div>
          <span>EduSphere</span>
        </div>

        <div className="auth-hero">

          <div className="auth-tag">
            <span className="online-dot" />
            YOUR SMART LEARNING SPACE
          </div>

          <h1>
            Learn beyond
            <br />
            <span>boundaries.</span>
          </h1>

          <p>
            Discover knowledge, build skills and turn
            your learning goals into real achievements.
            Your journey starts here.
          </p>

          <div className="auth-feature-list">

            <div>
              <span>✦</span>
              <p>Explore curated learning courses</p>
            </div>

            <div>
              <span>◈</span>
              <p>Track your learning progress</p>
            </div>

            <div>
              <span>⌁</span>
              <p>Learn smarter, grow faster</p>
            </div>

          </div>

        </div>

        <div className="auth-left-footer">
          <span>EDUSPHERE</span>
          <span>LEARN · GROW · ACHIEVE</span>
        </div>

      </section>


      {/* RIGHT SECTION */}

      <section className="auth-right">

        <form
          className="auth-card"
          onSubmit={submit}
        >

          <div className="auth-card-top">

            <span className="auth-mini-label">
              {signup ? 'GET STARTED' : 'WELCOME BACK'}
            </span>

            <div className="auth-mini-mark">✦</div>

          </div>


          <h2>
            {signup
              ? 'Create your account'
              : 'Sign in to EduSphere'}
          </h2>


          <p className="auth-sub">
            {signup
              ? 'Create an account and begin your learning journey.'
              : 'Enter your details to access your learning space.'}
          </p>


          {/* SOCIAL LOGIN */}

          <div className="social-buttons">

            <button
              type="button"
              className="social-btn"
              onClick={() => socialLogin('Google')}
            >
              <span className="google-icon">G</span>
              Continue with Google
            </button>


            <button
              type="button"
              className="social-btn"
              onClick={() => socialLogin('GitHub')}
            >

              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15 1 .1.74 2.06 3.45 1.46.1-.73.39-1.23.7-1.51-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.03.75 2.08V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z"
                />
              </svg>

              Continue with GitHub

            </button>

          </div>


          <div className="auth-divider">
            <span />
            <small>OR CONTINUE WITH EMAIL</small>
            <span />
          </div>


          {/* SIGNUP NAME */}

          {signup && (
            <label className="auth-field">

              Full name

              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />

            </label>
          )}


          {/* EMAIL */}

          <label className="auth-field">

            Email address

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />

          </label>


          {/* PASSWORD */}

          <label className="auth-field">

            Password

            <div className="password-wrap">

              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>

          </label>


          {/* OPTIONS */}

          {!signup && (
            <div className="auth-options">

              <label className="remember-option">
                <input type="checkbox" />
                Remember me
              </label>

              <span className="forgot-text">
                Forgot password?
              </span>

            </div>
          )}


          {/* ERROR MESSAGE */}

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}


          {/* SUBMIT */}

          <button
            className="auth-submit"
            disabled={busy}
          >

            {busy
              ? 'Please wait...'
              : signup
              ? 'Create account'
              : 'Sign in'}

            <span>↗</span>

          </button>


          {/* SWITCH LOGIN / SIGNUP */}

          <div className="auth-switch">

            {signup
              ? 'Already have an account?'
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => nav(signup ? '/login' : '/signup')}
            >
              {signup ? 'Sign in' : 'Create account'}
            </button>

          </div>


          {/* DEMO ADMIN */}

          {!signup && (
            <div className="demo-credentials">

              <b>Demo admin credentials</b>

              <span>admin@edusphere.demo</span>
              <span>Admin123!</span>

              <small>
                Run the backend seed script to create the demo account.
              </small>

            </div>
          )}


          <div className="auth-terms">

            By continuing, you agree to EduSphere's

            <span> Terms of Service</span> and

            <span> Privacy Policy.</span>

          </div>

        </form>

      </section>

    </div>
  );
}


// ================= MAIN APP =================

function App() {

  return (

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          {/* LOGIN */}

          <Route
            path="/login"
            element={<AuthPage />}
          />


          {/* SIGNUP */}

          <Route
            path="/signup"
            element={<AuthPage signup />}
          />


          {/* GOOGLE / GITHUB CALLBACK */}

          <Route
            path="/auth/callback"
            element={<GoogleCallback />}
          />


          {/* PROTECTED DASHBOARD */}

          <Route
            path="/"
            element={
              <Guard>
                <Layout />
              </Guard>
            }
          >

            <Route
              index
              element={<Dashboard />}
            />

            <Route
              path="courses"
              element={<Courses />}
            />

            <Route
              path="my-learning"
              element={<MyLearning />}
            />

            <Route
              path="assignments"
              element={<Assignments />}
            />

            <Route
              path="quizzes"
              element={<Quizzes />}
            />

            <Route
              path="planner"
              element={<Planner />}
            />

            <Route
              path="forum"
              element={<Forum />}
            />

            <Route
              path="notifications"
              element={<Notifications />}
            />

            <Route
              path="analytics"
              element={<Analytics />}
            />

            <Route
              path="admin"
              element={<Admin />}
            />

          </Route>


          {/* UNKNOWN ROUTES */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  );
}


// ================= RENDER =================

createRoot(
  document.getElementById('root')
).render(

  <React.StrictMode>
    <App />
  </React.StrictMode>

);
