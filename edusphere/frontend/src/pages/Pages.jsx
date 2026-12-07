
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

import {
  Search, Plus, ArrowUpRight, Play, BookOpen, Clock,
  TrendingUp, CheckCircle2, Calendar, Star, Send, Trophy,
  Target, Flame, Trash2, Brain, Bell, Settings, User,
  ShieldCheck, HelpCircle, Lock, Sun, Globe, Mail, Save
} from 'lucide-react';

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  Tooltip, CartesianGrid
} from 'recharts';

const fallbackCourses = [
  {
    _id: 'demo1',
    title: 'Full Stack Web Development',
    description: 'Build modern web apps from fundamentals to deployment using React, Node.js, and MongoDB.',
    category: 'Development',
    level: 'Beginner',
    duration: '8 weeks',
    instructor: 'Alex Morgan',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Web foundations' }, { title: 'React fundamentals' }, { title: 'Express APIs' }, { title: 'MongoDB and deployment' }]
  },
  {
    _id: 'demo2',
    title: 'Data Science with Python',
    description: 'Explore data, visualize patterns and build your first machine learning models.',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: 'Priya Sharma',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Python for data' }, { title: 'Pandas & NumPy' }, { title: 'Data Visualization' }, { title: 'Intro to Scikit-Learn' }]
  },
  {
    _id: 'demo3',
    title: 'UI/UX Design Essentials',
    description: 'Learn design systems, user flows, wireframing and practical interface design in Figma.',
    category: 'Design',
    level: 'Beginner',
    duration: '4 weeks',
    instructor: 'Jordan Lee',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Design thinking' }, { title: 'Wireframes & Prototyping' }, { title: 'Design systems' }]
  },
  {
    _id: 'demo4',
    title: 'Machine Learning & Deep Learning Bootcamp',
    description: 'Master supervised learning, neural networks, TensorFlow, and real-world AI pipelines.',
    category: 'Data Science',
    level: 'Advanced',
    duration: '10 weeks',
    instructor: 'Dr. Aarav Verma',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Regression & Classification' }, { title: 'Decision Trees & XGBoost' }, { title: 'Neural Networks' }, { title: 'Model Deployment' }]
  },
  {
    _id: 'demo5',
    title: 'React & Next.js Mastery',
    description: 'Build production-grade frontend architectures with hooks, server actions, and performance tuning.',
    category: 'Development',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: 'Rohan Kapoor',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Advanced Hooks' }, { title: 'State Management' }, { title: 'App Router & SSR' }, { title: 'Testing & Optimization' }]
  },
  {
    _id: 'demo6',
    title: 'Data Structures & Algorithms in C++',
    description: 'Crack coding interviews with arrays, trees, graphs, recursion, and dynamic programming.',
    category: 'Development',
    level: 'Intermediate',
    duration: '9 weeks',
    instructor: 'Vikramaditya Nair',
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Time & Space Complexity' }, { title: 'Trees & Graphs' }, { title: 'Greedy & Backtracking' }, { title: 'Dynamic Programming' }]
  },
  {
    _id: 'demo7',
    title: 'Generative AI & LLM Engineering',
    description: 'Build RAG applications, prompt pipelines, and AI agents using modern language models.',
    category: 'Data Science',
    level: 'Advanced',
    duration: '5 weeks',
    instructor: 'Ananya Sen',
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Transformer Basics' }, { title: 'Prompt Engineering' }, { title: 'Vector Databases & RAG' }, { title: 'AI Agents' }]
  },
  {
    _id: 'demo8',
    title: 'Node.js, Express & MongoDB Backend',
    description: 'Design secure REST APIs, JWT & OAuth authentication, and scalable database schemas.',
    category: 'Development',
    level: 'Beginner',
    duration: '5 weeks',
    instructor: 'Kabir Malhotra',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'REST Architecture' }, { title: 'MongoDB & Mongoose' }, { title: 'JWT & OAuth2' }, { title: 'API Security' }]
  },
  {
    _id: 'demo9',
    title: 'Product Design & Interactive Prototyping',
    description: 'Turn user research into high-converting digital products with micro-interactions.',
    category: 'Design',
    level: 'Intermediate',
    duration: '5 weeks',
    instructor: 'Meera Krishnan',
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'User Research' }, { title: 'Information Architecture' }, { title: 'Figma Auto-Layout' }, { title: 'Usability Testing' }]
  },
  {
    _id: 'demo10',
    title: 'Cloud Computing & DevOps Fundamentals',
    description: 'Deploy containerized applications using Docker, GitHub Actions CI/CD, and AWS.',
    category: 'Development',
    level: 'Advanced',
    duration: '7 weeks',
    instructor: 'Siddharth Rao',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Linux & Networking' }, { title: 'Docker Containers' }, { title: 'CI/CD Pipelines' }, { title: 'Cloud Deployment' }]
  },
  {
    _id: 'demo11',
    title: 'SQL & Database Management Systems',
    description: 'Master relational database modeling, normalization, indexing, and complex SQL queries.',
    category: 'Data Science',
    level: 'Beginner',
    duration: '4 weeks',
    instructor: 'Neha Kulkarni',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'ER Modeling' }, { title: 'Joins & Subqueries' }, { title: 'Normalization' }, { title: 'Query Optimization' }]
  },
  {
    _id: 'demo12',
    title: 'Mobile App Development with React Native',
    description: 'Create cross-platform iOS and Android apps with smooth navigation and native APIs.',
    category: 'Development',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: 'Devansh Joshi',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Expo & Core Components' }, { title: 'Navigation' }, { title: 'API Integration' }, { title: 'Publishing Apps' }]
  },
  {
    _id: 'demo13',
    title: 'Design Systems & Accessibility',
    description: 'Build scalable component libraries with WCAG accessibility and responsive tokens.',
    category: 'Design',
    level: 'Advanced',
    duration: '4 weeks',
    instructor: 'Claire Bennett',
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Design Tokens' }, { title: 'Component Architecture' }, { title: 'Color & Typography' }, { title: 'Accessibility Audits' }]
  },
  {
    _id: 'demo14',
    title: 'Computer Vision with Python & OpenCV',
    description: 'Build image classification, object detection, and OCR pipelines from scratch.',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: 'Dr. Kavita Iyer',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
    lessons: [{ title: 'Image Processing Basics' }, { title: 'CNNs in TensorFlow' }, { title: 'Object Detection' }, { title: 'Real-time Video Tracking' }]
  }
];

function toArray(response, fallback = []) {
  if (Array.isArray(response)) return response;

  if (response && typeof response === 'object') {
    const possibleArrays = [
      'courses', 'enrollments', 'assignments', 'announcements',
      'items', 'notifications', 'quizzes', 'planner', 'posts',
      'submissions', 'data'
    ];

    for (const key of possibleArrays) {
      if (Array.isArray(response[key])) return response[key];
    }
  }

  return fallback;
}

function useLoad(path, initial = []) {
  const [data, setData] = useState(initial);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api.get(path)
      .then((response) => {
        if (!active) return;

        if (Array.isArray(initial)) {
          const parsed = toArray(response.data, initial);
          setData(parsed.length > 0 ? parsed : initial);
        } else {
          const result = response.data;

          if (result && typeof result === 'object' && !Array.isArray(result)) {
            setData(result.analytics || result.stats || result.data || result);
          } else {
            setData(initial);
          }
        }

        setError('');
      })
      .catch((e) => {
        if (!active) return;
        setError(
          e.response?.data?.message ||
          'Connect backend and MongoDB to load live data.'
        );
      });

    return () => {
      active = false;
    };
  }, [path]);

  return [data, setData, error];
}

function Heading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function Stat({ icon, caption, value, change }) {
  const Icon = icon;

  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon"><Icon size={18} /></div>
        <span className="stat-change">{change}</span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-caption">{caption}</div>
    </div>
  );
}

function CourseCard({ course, onEnroll, enrolled = false }) {
  const instructorName =
    typeof course.instructor === 'object' && course.instructor !== null
      ? course.instructor.name || 'EduSphere'
      : course.instructor || 'EduSphere';

  return (
    <article className="course-card">
      <div
        className="course-image"
        style={{
          backgroundImage: `url(${course.thumbnail || fallbackCourses[0].thumbnail})`
        }}
      >
        <span className="course-level">{course.level || 'Beginner'}</span>
        <button className="course-play" type="button">
          <Play size={17} fill="currentColor" />
        </button>
      </div>

      <div className="course-body">
        <div className="course-category">{course.category || 'Learning'}</div>
        <h3>{course.title || 'Untitled Course'}</h3>
        <p>{course.description || 'Explore this learning course.'}</p>

        <div className="course-meta">
          <span><Clock size={14} /> {course.duration || 'Self paced'}</span>
          <span><BookOpen size={14} /> {course.lessons?.length || 0} lessons</span>
        </div>

        <div className="course-footer">
          <span className="instructor">
            <div className="mini-avatar">{instructorName[0]}</div>
            {instructorName}
          </span>

          <button
            className="btn-primary small"
            type="button"
            onClick={() => onEnroll?.(course)}
          >
            {enrolled ? 'Continue' : 'Enroll'}
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

// DASHBOARD
export function Dashboard() {
  const { user } = useAuth();
  const [courses] = useLoad('/courses', fallbackCourses);
  const [enrollments] = useLoad('/enrollments/me', []);
  const [announcements] = useLoad('/announcements', []);
  const [analytics] = useLoad('/analytics/me', {});
  const [assignments] = useLoad('/assignments', []);
  const nav = useNavigate();

  const safeCourses = toArray(courses, fallbackCourses);
  const displayCourses = safeCourses.length > 0 ? safeCourses : fallbackCourses;
  const my = toArray(enrollments);
  const safeAnnouncements = toArray(announcements);
  const safeAssignments = toArray(assignments);

  const stats = [
    { icon: BookOpen, caption: 'Courses enrolled', value: my.length, change: 'Your learning' },
    { icon: CheckCircle2, caption: 'Courses completed', value: analytics?.completed || 0, change: 'Keep it up' },
    { icon: TrendingUp, caption: 'Average progress', value: `${analytics?.averageProgress || 0}%`, change: 'Across courses' },
    { icon: Trophy, caption: 'Experience points', value: user?.xp || analytics?.xp || 0, change: 'Level up' }
  ];

  return (
    <>
      <Heading
        eyebrow="OVERVIEW"
        title={`Good ${
          new Date().getHours() < 12
            ? 'morning'
            : new Date().getHours() < 17
              ? 'afternoon'
              : 'evening'
        }, ${user?.name?.split(' ')[0] || 'Learner'} 👋`}
        subtitle="Your learning journey, all in one place."
        action={
          <button className="btn-primary" onClick={() => nav('/courses')}>
            Explore courses <ArrowUpRight size={16} />
          </button>
        }
      />

      <div className="stat-grid">
        {stats.map((s) => <Stat key={s.caption} {...s} />)}
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Continue learning</h2>
              <p>Pick up where you left off</p>
            </div>
            <Link to="/my-learning" className="text-link">
              View all <ArrowUpRight size={15} />
            </Link>
          </div>

          {my.length ? (
            my.slice(0, 3).map((e) => (
              <div className="continue-row" key={e._id}>
                <img
                  src={e.course?.thumbnail || fallbackCourses[0].thumbnail}
                  alt={e.course?.title || 'Course'}
                />
                <div className="continue-info">
                  <b>{e.course?.title || 'Course'}</b>
                  <small>{e.progress || 0}% complete</small>
                  <div className="progress">
                    <span style={{ width: `${e.progress || 0}%` }} />
                  </div>
                </div>
                <button className="icon-btn" onClick={() => nav('/my-learning')}>
                  <Play size={17} />
                </button>
              </div>
            ))
          ) : (
            <div className="empty">
              <BookOpen size={26} />
              <p>Enroll in your first course to start learning.</p>
              <button className="btn-secondary" onClick={() => nav('/courses')}>
                Browse courses
              </button>
            </div>
          )}
        </section>

        <section className="panel welcome-panel">
          <div className="welcome-art">
            <div className="art-orbit orbit1" />
            <div className="art-orbit orbit2" />
            <div className="art-center">✦</div>
            <div className="art-float">✧</div>
          </div>
          <div className="welcome-copy">
            <span className="pill-blue">YOUR LEARNING SPACE</span>
            <h2>Learning is a journey.<br /><em>Make it yours.</em></h2>
            <p>Set goals, build momentum and unlock new skills one lesson at a time.</p>
            <button className="btn-primary" onClick={() => nav('/planner')}>
              Plan my week <ArrowUpRight size={16} />
            </button>
          </div>
        </section>
      </div>

      <div className="section-title-row">
        <div>
          <h2>Featured courses</h2>
          <p>Curated for your next skill upgrade</p>
        </div>
        <Link className="text-link" to="/courses">
          See all courses <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="course-grid">
        {displayCourses.slice(0, 3).map((c) => (
          <CourseCard key={c._id} course={c} onEnroll={() => nav('/courses')} />
        ))}
      </div>

      <div className="dashboard-grid bottom-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Upcoming deadlines</h2>
              <p>Stay ahead of your work</p>
            </div>
            <Link className="text-link" to="/assignments">All assignments</Link>
          </div>

          {safeAssignments.length ? (
            safeAssignments.slice(0, 4).map((a) => (
              <div className="deadline-row" key={a._id}>
                <div className="deadline-icon"><Calendar size={17} /></div>
                <div>
                  <b>{a.title}</b>
                  <small>{a.course?.title || 'Course assignment'}</small>
                </div>
                <span className="deadline-date">
                  {a.dueDate ? new Date(a.dueDate).toLocaleDateString() : 'No deadline'}
                </span>
              </div>
            ))
          ) : <p className="empty">No deadlines yet.</p>}
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Announcements</h2>
              <p>Latest updates from your learning community</p>
            </div>
          </div>

          {safeAnnouncements.length ? (
            safeAnnouncements.slice(0, 3).map((a) => (
              <div className="announcement" key={a._id}>
                <div className="announce-dot" />
                <div>
                  <b>{a.title}</b>
                  <p>{a.message}</p>
                  <small>{a.createdAt ? new Date(a.createdAt).toLocaleDateString() : ''}</small>
                </div>
              </div>
            ))
          ) : <p className="empty">No announcements yet.</p>}
        </section>
      </div>
    </>
  );
}

// COURSES
export function Courses() {
  const [courses, setCourses] = useState(fallbackCourses);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [level, setLevel] = useState('All');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;

    const filterLocal = (list) =>
      list.filter((c) =>
        (!q || c.title?.toLowerCase().includes(q.toLowerCase()) ||
          c.description?.toLowerCase().includes(q.toLowerCase())) &&
        (cat === 'All' || c.category === cat) &&
        (level === 'All' || c.level === level)
      );

    api.get('/courses', { params: { q, category: cat, level } })
      .then((r) => {
        if (!active) return;
        const apiCourses = toArray(r.data, []);
        setCourses(apiCourses.length > 0 ? apiCourses : filterLocal(fallbackCourses));
      })
      .catch(() => {
        if (active) setCourses(filterLocal(fallbackCourses));
      });

    return () => { active = false; };
  }, [q, cat, level]);

  async function enroll(c) {
    if (String(c._id).startsWith('demo')) {
      setNotice(`Demo mode: "${c.title}" enrolled! Start backend to save permanently.`);
      return;
    }

    try {
      await api.post(`/courses/${c._id}/enroll`);
      setNotice(`You're enrolled in ${c.title}!`);
    } catch (e) {
      setNotice(e.response?.data?.message || 'Could not enroll. Please make sure backend is running.');
    }
  }

  return (
    <>
      <Heading eyebrow="COURSE CATALOG" title="Explore courses" subtitle="Discover new skills and build your future." />

      <div className="filter-bar">
        <div className="search-box">
          <Search size={17} />
          <input placeholder="Search courses, skills..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option>All</option>
          <option>Development</option>
          <option>Data Science</option>
          <option>Design</option>
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option>All</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      {notice && <div className="toast-message">{notice}</div>}

      <div className="course-grid">
        {toArray(courses).map((c) => <CourseCard key={c._id} course={c} onEnroll={enroll} />)}
      </div>
    </>
  );
}

// MY LEARNING
export function MyLearning() {
  const [enrollments] = useLoad('/enrollments/me', []);
  const nav = useNavigate();
  const safeEnrollments = toArray(enrollments);

  return (
    <>
      <Heading eyebrow="MY LEARNING" title="Your courses" subtitle="Your learning progress and enrolled courses." />
      <div className="course-grid">
        {safeEnrollments.map((e) => (
          <CourseCard
            key={e._id}
            course={{ ...(e.course || {}), duration: e.course?.duration }}
            enrolled
            onEnroll={() => nav('/courses')}
          />
        ))}
      </div>
      {!safeEnrollments.length && (
        <div className="panel empty">
          <BookOpen />
          <p>No courses enrolled yet.</p>
          <Link className="btn-primary" to="/courses">Discover courses</Link>
        </div>
      )}
    </>
  );
}

// ASSIGNMENTS
export function Assignments() {
  const [items] = useLoad('/assignments', []);
  const [submissions] = useLoad('/submissions', []);
  const [modal, setModal] = useState(null);
  const [text, setText] = useState('');
  const [link, setLink] = useState('');

  const safeItems = toArray(items);
  const safeSubmissions = toArray(submissions);

  async function submit() {
    try {
      await api.post(`/assignments/${modal._id}/submit`, { text, link });
      alert('Submission saved!');
      setModal(null);
    } catch (e) {
      alert(e.response?.data?.message || 'Could not submit.');
    }
  }

  return (
    <>
      <Heading eyebrow="ACADEMIC WORK" title="Assignments" subtitle="Track deadlines, submit work and review feedback." />

      <div className="panel table-panel">
        <div className="panel-header">
          <h2>Assignment list</h2>
          <span className="pill-blue">{safeItems.length} total</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Assignment</th><th>Course</th><th>Due date</th>
                <th>Marks</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {safeItems.map((a) => {
                const s = safeSubmissions.find((x) => x.assignment?._id === a._id);
                return (
                  <tr key={a._id}>
                    <td><b>{a.title}</b><small>{a.description}</small></td>
                    <td>{a.course?.title || '—'}</td>
                    <td>{a.dueDate ? new Date(a.dueDate).toLocaleDateString() : '—'}</td>
                    <td>{a.totalMarks}</td>
                    <td><span className={`status ${s ? 'done' : 'pending'}`}>{s?.status || 'Pending'}</span></td>
                    <td>
                      <button className="btn-secondary small" onClick={() => setModal(a)}>
                        {s ? 'Update' : 'Submit'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!safeItems.length && <div className="empty">No assignments yet. Seed demo data to get started.</div>}
      </div>

      {modal && (
        <div className="modal-backdrop">
          <div className="modal">
            <button className="modal-close" onClick={() => setModal(null)}>×</button>
            <h2>Submit assignment</h2>
            <p>{modal.title}</p>
            <label>
              Submission notes
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your work..." />
            </label>
            <label>
              Project / GitHub link
              <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." />
            </label>
            <button className="btn-primary" onClick={submit}>Submit work <Send size={16} /></button>
          </div>
        </div>
      )}
    </>
  );
}

// QUIZZES
export function Quizzes() {
  const [quizzes] = useLoad('/quizzes', []);
  const [active, setActive] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const safeQuizzes = toArray(quizzes);

  async function finish() {
    const questions = active.questions || [];
    const localScore = answers.filter((a, i) => Number(a) === Number(questions[i]?.correctIndex)).length;

    try {
      const r = await api.post(`/quizzes/${active.id || active._id}/attempt`, { answers });

      if ((r.data?.score === 0 || r.data?.score === undefined) && localScore > 0) {
        setResult({
          score: localScore,
          total: questions.length,
          percentage: questions.length ? Math.round((localScore / questions.length) * 100) : 0,
          xpEarned: localScore * 10
        });
      } else {
        setResult(r.data);
      }
    } catch {
      setResult({
        score: localScore,
        total: questions.length,
        percentage: questions.length ? Math.round((localScore / questions.length) * 100) : 0,
        xpEarned: localScore * 10
      });
    }
  }

  return (
    <>
      <Heading eyebrow="SKILL CHECK" title="Quizzes & challenges" subtitle="Practice your knowledge and earn XP for every correct answer." />

      <div className="quiz-grid">
        {safeQuizzes.map((q) => (
          <article className="quiz-card" key={q._id || q.id}>
            <div className="quiz-icon"><Brain size={22} /></div>
            <span className="pill-blue">{q.questionCount || q.questions?.length || 0} questions</span>
            <h3>{q.title}</h3>
            <p>Test your knowledge and build your learning streak.</p>
            <button className="btn-primary" onClick={() => {
              setActive(q);
              setAnswers([]);
              setResult(null);
            }}>
              Start quiz <ArrowUpRight size={16} />
            </button>
          </article>
        ))}
      </div>

      {!safeQuizzes.length && <div className="panel empty">No quizzes available yet.</div>}

      {active && (
        <div className="modal-backdrop">
          <div className="modal quiz-modal">
            <button className="modal-close" onClick={() => setActive(null)}>×</button>

            {result ? (
              <div className="quiz-result">
                <div className="result-ring">{result.percentage}%</div>
                <h2>Quiz complete!</h2>
                <p>You scored {result.score} out of {result.total}</p>
                <div className="xp-pill">✦ +{result.xpEarned} XP earned</div>
                <button className="btn-primary" onClick={() => setActive(null)}>Done</button>
              </div>
            ) : (
              <>
                <div className="eyebrow">{active.title}</div>
                <h2>Knowledge check</h2>

                {(Array.isArray(active.questions) ? active.questions : []).map((q, i) => (
                  <div className="question" key={i}>
                    <b>{i + 1}. {q.question}</b>
                    <div className="options">
                      {(Array.isArray(q.options) ? q.options : []).map((o, j) => (
                        <button
                          className={`option ${answers[i] === j ? 'selected' : ''}`}
                          key={j}
                          onClick={() => setAnswers((previous) => {
                            const next = [...previous];
                            next[i] = j;
                            return next;
                          })}
                        >
                          {String.fromCharCode(65 + j)}. {o}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  className="btn-primary"
                  disabled={!active.questions?.length || answers.length !== active.questions.length || answers.some((a) => a === undefined)}
                  onClick={finish}
                >
                  Submit quiz <ArrowUpRight size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// PLANNER
export function Planner() {
  const [items, setItems] = useLoad('/planner', []);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [course, setCourse] = useState('');
  const safeItems = toArray(items);

  async function add() {
    if (!title || !date) return;

    try {
      const r = await api.post('/planner', { title, date, time, course });
      setItems((previous) => [...toArray(previous), r.data]);
      setTitle('');
    } catch {
      alert('Planner needs backend connection.');
    }
  }

  async function toggle(item) {
    try {
      const r = await api.put(`/planner/${item._id}`, { done: !item.done });
      setItems((previous) => toArray(previous).map((x) => x._id === item._id ? r.data : x));
    } catch {
      // Keep current state if the update fails.
    }
  }

  return (
    <>
      <Heading eyebrow="PERSONAL PRODUCTIVITY" title="Study planner" subtitle="Plan your study sessions and build consistent habits." />

      <div className="planner-layout">
        <section className="panel planner-form">
          <h2>Add study session</h2>
          <label>
            Session title
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Revise React hooks" />
          </label>
          <label>
            Course / topic
            <input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course or topic" />
          </label>
          <div className="two-fields">
            <label>
              Date
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label>
              Time
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </label>
          </div>
          <button className="btn-primary" onClick={add}>Add to planner <Plus size={16} /></button>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div><h2>Upcoming sessions</h2><p>Stay consistent with your goals</p></div>
          </div>
          {safeItems.map((item) => (
            <div className={`planner-item ${item.done ? 'completed' : ''}`} key={item._id}>
              <button className="check-circle" onClick={() => toggle(item)}>
                {item.done && <CheckCircle2 size={16} />}
              </button>
              <div>
                <b>{item.title}</b>
                <small>{item.course} · {new Date(item.date).toLocaleDateString()} {item.time}</small>
              </div>
              <span className="planner-status">{item.done ? 'Done' : 'Planned'}</span>
            </div>
          ))}
          {!safeItems.length && <div className="empty">No sessions planned yet.</div>}
        </section>
      </div>
    </>
  );
}

// FORUM
export function Forum() {
  const [posts, setPosts] = useLoad('/forum', []);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [reply, setReply] = useState({});
  const safePosts = toArray(posts);

  async function create() {
    if (!title || !body) return;

    try {
      const r = await api.post('/forum', { title, body });
      setPosts((previous) => [r.data, ...toArray(previous)]);
      setTitle('');
      setBody('');
    } catch {
      alert('Connect backend to post in community.');
    }
  }

  async function sendReply(p) {
    try {
      const r = await api.post(`/forum/${p._id}/replies`, { body: reply[p._id] });
      setPosts((previous) => toArray(previous).map((x) => x._id === p._id ? r.data : x));
      setReply((previous) => ({ ...previous, [p._id]: '' }));
    } catch {
      // Reply was not saved.
    }
  }

  return (
    <>
      <Heading eyebrow="LEARNING COMMUNITY" title="Discussion forum" subtitle="Ask questions, share insights and learn together." />

      <div className="panel post-composer">
        <h2>Start a discussion</h2>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Discussion title" />
        <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="What's on your mind?" />
        <button className="btn-primary" onClick={create}>Post discussion <Send size={16} /></button>
      </div>

      <div className="forum-list">
        {safePosts.map((p) => (
          <article className="panel forum-post" key={p._id}>
            <div className="post-author">
              <div className="avatar">{p.author?.name?.[0] || 'L'}</div>
              <div>
                <b>{p.author?.name || 'Learner'}</b>
                <small>{p.createdAt ? new Date(p.createdAt).toLocaleDateString() : ''}</small>
              </div>
            </div>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <div className="reply-list">
              {(Array.isArray(p.replies) ? p.replies : []).map((r, i) => (
                <div className="reply" key={i}><b>{r.author?.name || 'Member'}</b> {r.body}</div>
              ))}
            </div>
            <div className="reply-box">
              <input
                value={reply[p._id] || ''}
                onChange={(e) => setReply({ ...reply, [p._id]: e.target.value })}
                placeholder="Write a reply..."
              />
              <button className="icon-btn" onClick={() => sendReply(p)}><Send size={16} /></button>
            </div>
          </article>
        ))}
      </div>

      {!safePosts.length && <div className="panel empty">No discussions yet.</div>}
    </>
  );
}

// NOTIFICATIONS
export function Notifications() {
  const [items, setItems] = useLoad('/notifications', []);
  const safeItems = toArray(items);

  async function read(n) {
    try {
      await api.put(`/notifications/${n._id}/read`);
      setItems((previous) => toArray(previous).map((x) => x._id === n._id ? { ...x, read: true } : x));
    } catch {
      // Notification was not updated.
    }
  }

  return (
    <>
      <Heading eyebrow="UPDATES" title="Notifications" subtitle="Keep up with your learning updates and reminders." />

      <div className="panel notification-list">
        {safeItems.map((n) => (
          <div className={`notification ${n.read ? 'read' : ''}`} key={n._id}>
            <div className="notification-icon"><Bell size={17} /></div>
            <div>
              <b>{n.title}</b>
              <p>{n.message}</p>
              <small>{n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}</small>
            </div>
            {!n.read && (
              <button className="btn-secondary small" onClick={() => read(n)}>Mark read</button>
            )}
          </div>
        ))}
        {!safeItems.length && <div className="empty">You're all caught up. Notifications appear here.</div>}
      </div>
    </>
  );
}

// ANALYTICS
export function Analytics() {
  const [data] = useLoad('/analytics/me', {});

  const chart = [
    { name: 'Progress', value: data.averageProgress || 0 },
    { name: 'Quiz average', value: data.quizAverage || 0 },
    { name: 'Completion', value: (data.completed || 0) * 10 }
  ];

  return (
    <>
      <Heading eyebrow="PERFORMANCE" title="Learning analytics" subtitle="Understand your progress and celebrate milestones." />

      <div className="stat-grid">
        <Stat icon={Target} caption="Average course progress" value={`${data.averageProgress || 0}%`} change="Learning momentum" />
        <Stat icon={CheckCircle2} caption="Completed courses" value={data.completed || 0} change="Milestones" />
        <Stat icon={Brain} caption="Quiz average" value={`${data.quizAverage || 0}%`} change="Knowledge checks" />
        <Stat icon={Trophy} caption="XP earned" value={data.xp || 0} change="Achievements" />
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-header"><h2>Performance overview</h2></div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#243047" />
                <XAxis dataKey="name" stroke="#8190aa" />
                <YAxis stroke="#8190aa" />
                <Tooltip />
                <Bar dataKey="value" fill="#6b8cff" radius={[7, 7, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel achievement-panel">
          <div className="panel-header"><h2>Achievements</h2></div>
          <div className="achievement">
            <div className="achievement-badge"><Flame /></div>
            <div><b>First steps</b><small>Start your learning journey</small></div>
            <span>Unlocked</span>
          </div>
          <div className="achievement">
            <div className="achievement-badge"><BookOpen /></div>
            <div><b>Knowledge seeker</b><small>Enroll in a course</small></div>
            <span>{data.enrollments?.length ? 'Unlocked' : 'Locked'}</span>
          </div>
          <div className="achievement">
            <div className="achievement-badge"><Trophy /></div>
            <div><b>Quiz champion</b><small>Earn 100 quiz XP</small></div>
            <span>{(data.xp || 0) >= 100 ? 'Unlocked' : 'Locked'}</span>
          </div>
          <div className="achievement">
            <div className="achievement-badge"><Star /></div>
            <div><b>Course finisher</b><small>Complete a course</small></div>
            <span>{data.completed ? 'Unlocked' : 'Locked'}</span>
          </div>
        </section>
      </div>
    </>
  );
}

// ADMIN
export function Admin() {
  const { user } = useAuth();
  const [courses, setCourses] = useLoad('/admin/courses', []);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Development');
  const [level, setLevel] = useState('Beginner');
  const [duration, setDuration] = useState('');
  const [editing, setEditing] = useState(null);
  const safeCourses = toArray(courses);

  async function save() {
    try {
      const payload = {
        title,
        description: desc,
        category,
        level,
        duration,
        status: 'Published',
        instructor: user?._id,
        lessons: []
      };

      const r = editing
        ? await api.put(`/courses/${editing}`, payload)
        : await api.post('/courses', payload);

      setCourses((previous) => editing
        ? toArray(previous).map((c) => c._id === editing ? r.data : c)
        : [r.data, ...toArray(previous)]
      );

      reset();
    } catch (e) {
      alert(e.response?.data?.message || 'Admin action failed. Log in as admin.');
    }
  }

  function reset() {
    setTitle('');
    setDesc('');
    setDuration('');
    setEditing(null);
  }

  async function remove(id) {
    if (!confirm('Delete this course?')) return;

    try {
      await api.delete(`/courses/${id}`);
      setCourses((previous) => toArray(previous).filter((c) => c._id !== id));
    } catch (e) {
      alert(e.response?.data?.message || 'Delete failed');
    }
  }

  return (
    <>
      <Heading eyebrow="ADMIN CONSOLE" title="Course management" subtitle="Create, edit and manage the learning catalog." />

      <div className="admin-layout">
        <section className="panel admin-form">
          <h2>{editing ? 'Edit course' : 'Create a course'}</h2>
          <label>
            Course title
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Course name" />
          </label>
          <label>
            Description
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Course description" />
          </label>
          <div className="two-fields">
            <label>
              Category
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Development</option>
                <option>Data Science</option>
                <option>Design</option>
                <option>Business</option>
              </select>
            </label>
            <label>
              Level
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </label>
          </div>
          <label>
            Duration
            <input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g. 5 weeks" />
          </label>
          <div className="form-actions">
            <button className="btn-primary" onClick={save}>
              {editing ? 'Update course' : 'Create course'} <Plus size={16} />
            </button>
            {editing && <button className="btn-secondary" onClick={reset}>Cancel</button>}
          </div>
        </section>

        <section className="panel table-panel">
          <div className="panel-header">
            <h2>Course catalog</h2>
            <span className="pill-blue">{safeCourses.length} courses</span>
          </div>
          <div className="admin-course-list">
            {safeCourses.map((c) => (
              <div className="admin-course" key={c._id}>
                <div
                  className="admin-course-thumb"
                  style={{ backgroundImage: `url(${c.thumbnail || fallbackCourses[0].thumbnail})` }}
                />
                <div className="admin-course-info">
                  <b>{c.title}</b>
                  <small>{c.category} · {c.level}</small>
                </div>
                <button
                  className="icon-btn"
                  onClick={() => {
                    setEditing(c._id);
                    setTitle(c.title || '');
                    setDesc(c.description || '');
                    setCategory(c.category || 'Development');
                    setLevel(c.level || 'Beginner');
                    setDuration(c.duration || '');
                  }}
                  title="Edit"
                >
                  <Settings size={16} />
                </button>
                <button className="icon-btn danger" onClick={() => remove(c._id)} title="Delete">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          {!safeCourses.length && <div className="empty">No courses available.</div>}
        </section>
      </div>
    </>
  );
}

// MY PROFILE
export function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(
    () => localStorage.getItem('profileName') || user?.name || ''
  );
  const [email] = useState(user?.email || '');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!localStorage.getItem('profileName') && user?.name) {
      setName(user.name);
    }
  }, [user?.name]);

  function saveProfile(e) {
    e.preventDefault();
    localStorage.setItem('profileName', name);
    setMessage('Profile name saved on this device.');
  }

  return (
    <>
      <Heading eyebrow="ACCOUNT" title="My Profile" subtitle="View and update your personal information." />

      <section className="panel account-panel">
        <div className="profile-avatar">{name?.charAt(0)?.toUpperCase() || 'U'}</div>
        <h2>{name || 'Learner'}</h2>
        <p>{email}</p>

        <form onSubmit={saveProfile} className="account-form">
          <label>
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Email address
            <input value={email} disabled />
          </label>
          <button className="btn-primary" type="submit"><Save size={16} /> Save profile</button>
        </form>

        {message && <p className="toast-message">{message}</p>}
        <p className="account-note">
          The profile name is saved in this browser. Permanent account updates require a backend profile-update API.
        </p>
      </section>
    </>
  );
}

// SETTINGS
export function SettingsPage() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('eduTheme') !== 'light'
  );
  const [notifications, setNotifications] = useState(
    () => localStorage.getItem('eduNotifications') !== 'off'
  );
  const [language, setLanguage] = useState(
    () => localStorage.getItem('eduLanguage') || 'English'
  );
  const [message, setMessage] = useState('');

  useEffect(() => {
    const shell = document.querySelector('.app-shell');
    if (shell) shell.classList.toggle('light', !darkMode);

    localStorage.setItem('eduTheme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  function saveSettings() {
    localStorage.setItem('eduNotifications', notifications ? 'on' : 'off');
    localStorage.setItem('eduLanguage', language);
    setMessage('Your preferences have been saved.');
  }

  return (
    <>
      <Heading eyebrow="PREFERENCES" title="Settings" subtitle="Manage your app appearance and preferences." />

      <div className="settings-list">
        <section className="panel settings-card">
          <div className="settings-icon"><Sun size={20} /></div>
          <div className="settings-info">
            <h3>Appearance</h3>
            <p>Switch between dark and light mode.</p>
          </div>
          <label className="setting-switch">
            <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
            <span>{darkMode ? 'Dark mode' : 'Light mode'}</span>
          </label>
        </section>

        <section className="panel settings-card">
          <div className="settings-icon"><Mail size={20} /></div>
          <div className="settings-info">
            <h3>Email Notifications</h3>
            <p>Enable or disable your email notification preference.</p>
          </div>
          <label className="setting-switch">
            <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
            <span>{notifications ? 'Enabled' : 'Disabled'}</span>
          </label>
        </section>

        <section className="panel settings-card">
          <div className="settings-icon"><Globe size={20} /></div>
          <div className="settings-info">
            <h3>Language</h3>
            <p>Choose your preferred display language.</p>
          </div>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option>English</option>
            <option>Hindi</option>
          </select>
        </section>

        <section className="panel settings-card">
          <div className="settings-icon"><Lock size={20} /></div>
          <div className="settings-info">
            <h3>Change Password</h3>
            <p>Use the password reset option to reset your password.</p>
          </div>
          <Link to="/login" className="btn-secondary small">Reset password</Link>
        </section>

        <button className="btn-primary" onClick={saveSettings}>
          <Save size={16} /> Save preferences
        </button>

        {message && <div className="toast-message">{message}</div>}
      </div>
    </>
  );
}

// PRIVACY & SECURITY
export function PrivacySecurity() {
  return (
    <>
      <Heading eyebrow="ACCOUNT PROTECTION" title="Privacy & Security" subtitle="Information about keeping your EduSphere account secure." />

      <div className="settings-list">
        <section className="panel settings-card">
          <div className="settings-icon"><ShieldCheck size={22} /></div>
          <div className="settings-info">
            <h3>Account Security</h3>
            <p>Use a strong, unique password and never share your login details.</p>
          </div>
        </section>

        <section className="panel settings-card">
          <div className="settings-icon"><Lock size={22} /></div>
          <div className="settings-info">
            <h3>Password Protection</h3>
            <p>Change your password regularly and sign out on shared devices.</p>
          </div>
        </section>

        <section className="panel settings-card">
          <div className="settings-icon"><User size={22} /></div>
          <div className="settings-info">
            <h3>Personal Information</h3>
            <p>Keep your profile information accurate and avoid sharing sensitive information publicly.</p>
          </div>
        </section>
      </div>
    </>
  );
}

// HELP & SUPPORT
export function HelpSupport() {
  const [question, setQuestion] = useState('');

  function sendQuestion(e) {
    e.preventDefault();

    const subject = encodeURIComponent('EduSphere Support Request');
    const body = encodeURIComponent(question);

    window.location.href =
      `mailto:support@edusphere.com?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <Heading eyebrow="WE ARE HERE TO HELP" title="Help & Support" subtitle="Find help with your learning platform." />

      <div className="settings-list">
        <section className="panel">
          <div className="settings-icon"><HelpCircle size={24} /></div>
          <h2>Frequently Asked Questions</h2>

          <div className="faq-item">
            <h3>How do I enroll in a course?</h3>
            <p>Open Courses, select a course and click the Enroll button.</p>
          </div>

          <div className="faq-item">
            <h3>Where can I see my progress?</h3>
            <p>Open My Learning or Analytics to check your learning progress.</p>
          </div>

          <div className="faq-item">
            <h3>Where can I submit assignments?</h3>
            <p>Open Assignments and select Submit for the assignment you want to complete.</p>
          </div>
        </section>

        <section className="panel">
          <h2>Contact Support</h2>
          <p>Write your question below. Your email application will open to send it.</p>

          <form onSubmit={sendQuestion} className="account-form">
            <label>
              Your question
              <textarea
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="How can we help you?"
              />
            </label>
            <button className="btn-primary" type="submit">
              <Mail size={16} /> Contact support
            </button>
          </form>

          <p className="account-note">
            Replace support@edusphere.com with your actual support email before publishing.
          </p>
        </section>
      </div>
    </>
  );
}
