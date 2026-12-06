import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';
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

import { authApi } from './services/api';
import './styles.css';

function Guard({ children }) {
  const { user } = useAuth();

  return user ? children : <Navigate to="/login" replace />;
}

function AuthPage({ signup = false }) {
  const { login, signup: register } = useAuth();

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);

  // FIX: useNavigate is imported from react-router-dom
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();

    setBusy(true);
    setError('');

    try {
      if (signup) {
        await register({
          name,
          email,
          password,
        });
      } else {
        await login({
          email,
          password,
        });
      }

      nav('/');
    } catch (e) {
      setError(
        e.response?.data?.message ||
          'Could not connect to API. Start the backend.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-brand">
        <div className="brand-mark">
          <span>✦</span>
        </div>

        <h1>EduSphere</h1>

        <p>Smart learning. Real progress.</p>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <div className="eyebrow">
          WELCOME {signup ? 'ABOARD' : 'BACK'}
        </div>

        <h2>
          {signup
            ? 'Create your account'
            : 'Sign in to continue'}
        </h2>

        <p className="auth-sub">
          {signup
            ? 'Start your learning journey today.'
            : 'Access your learning dashboard.'}
        </p>

        {signup && (
          <label>
            Full name

            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </label>
        )}

        <label>
          Email address

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>

        <label>
          Password

          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="6+ characters"
          />
        </label>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <button
          className="btn-primary full"
          disabled={busy}
        >
          {busy
            ? 'Please wait…'
            : signup
            ? 'Create account'
            : 'Sign in'}

          <ArrowIcon />
        </button>

        <div className="auth-switch">
          {signup
            ? 'Already have an account?'
            : 'New to EduSphere?'}

          <button
            type="button"
            onClick={() =>
              nav(signup ? '/login' : '/signup')
            }
          >
            {signup ? 'Sign in' : 'Create account'}
          </button>
        </div>

        <div className="demo-credentials">
          <b>Demo admin</b>

          <span>
            admin@edusphere.demo · Admin123!
          </span>

          <small>
            Run backend seed script to create demo account.
          </small>
        </div>
      </form>
    </div>
  );
}

function ArrowIcon() {
  return <span>↗</span>;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Authentication Pages */}

          <Route
            path="/login"
            element={<AuthPage />}
          />

          <Route
            path="/signup"
            element={<AuthPage signup />}
          />

          {/* Protected Application */}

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

          {/* Invalid Routes */}

          <Route
            path="*"
            element={<Navigate to="/" />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

createRoot(
  document.getElementById('root')
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);