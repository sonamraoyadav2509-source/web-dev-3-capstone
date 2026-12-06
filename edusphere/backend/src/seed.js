import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import { User, Course, Quiz, Assignment, Announcement } from './models/index.js';

await connectDB();

await User.deleteMany({ email: 'admin@edusphere.demo' });
const admin = await User.create({
  name: 'EduSphere Admin',
  email: 'admin@edusphere.demo',
  password: await bcrypt.hash('Admin123!', 10),
  role: 'admin'
});

await Course.deleteMany({});
await Quiz.deleteMany({});
await Assignment.deleteMany({});
await Announcement.deleteMany({});

const courses = await Course.insertMany([
  {
    title: 'Full Stack Web Development',
    description: 'Build modern web apps from fundamentals to deployment using React, Node.js, and MongoDB.',
    category: 'Development',
    level: 'Beginner',
    duration: '8 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['React', 'Node', 'MongoDB'],
    lessons: [
      { title: 'Web foundations', description: 'HTML, CSS and the web', order: 1, duration: 45 },
      { title: 'React fundamentals', description: 'Components and state', order: 2, duration: 60 },
      { title: 'Express APIs', description: 'Build REST APIs', order: 3, duration: 50 },
      { title: 'MongoDB and deployment', description: 'Data and deploy', order: 4, duration: 60 }
    ]
  },
  {
    title: 'Data Science with Python',
    description: 'Explore data, visualize patterns and build your first machine learning models.',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['Python', 'Pandas', 'ML'],
    lessons: [
      { title: 'Python for data', order: 1, duration: 40 },
      { title: 'Pandas & NumPy essentials', order: 2, duration: 50 },
      { title: 'Data Visualization', order: 3, duration: 55 },
      { title: 'Intro to Scikit-Learn', order: 4, duration: 60 }
    ]
  },
  {
    title: 'UI/UX Design Essentials',
    description: 'Learn design systems, user flows, wireframing and practical interface design in Figma.',
    category: 'Design',
    level: 'Beginner',
    duration: '4 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['Design', 'Figma', 'UX'],
    lessons: [
      { title: 'Design thinking', order: 1, duration: 35 },
      { title: 'Wireframes & Prototyping', order: 2, duration: 45 },
      { title: 'Design systems', order: 3, duration: 50 }
    ]
  },
  {
    title: 'Machine Learning & Deep Learning Bootcamp',
    description: 'Master supervised learning, neural networks, TensorFlow, and real-world AI pipelines.',
    category: 'Data Science',
    level: 'Advanced',
    duration: '10 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['Machine Learning', 'TensorFlow', 'Deep Learning'],
    lessons: [
      { title: 'Regression & Classification', order: 1, duration: 55 },
      { title: 'Decision Trees & XGBoost', order: 2, duration: 60 },
      { title: 'Neural Networks', order: 3, duration: 70 },
      { title: 'Model Deployment', order: 4, duration: 50 }
    ]
  },
  {
    title: 'React & Next.js Mastery',
    description: 'Build production-grade frontend architectures with hooks, server actions, and performance tuning.',
    category: 'Development',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['React', 'Next.js', 'Frontend'],
    lessons: [
      { title: 'Advanced Hooks', order: 1, duration: 45 },
      { title: 'State Management', order: 2, duration: 50 },
      { title: 'App Router & SSR', order: 3, duration: 60 },
      { title: 'Testing & Optimization', order: 4, duration: 45 }
    ]
  },
  {
    title: 'Data Structures & Algorithms in C++',
    description: 'Crack coding interviews with arrays, trees, graphs, recursion, and dynamic programming.',
    category: 'Development',
    level: 'Intermediate',
    duration: '9 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['DSA', 'C++', 'Algorithms'],
    lessons: [
      { title: 'Time & Space Complexity', order: 1, duration: 40 },
      { title: 'Trees & Graphs', order: 2, duration: 65 },
      { title: 'Greedy & Backtracking', order: 3, duration: 55 },
      { title: 'Dynamic Programming', order: 4, duration: 75 }
    ]
  },
  {
    title: 'Generative AI & LLM Engineering',
    description: 'Build RAG applications, prompt pipelines, and AI agents using modern language models.',
    category: 'Data Science',
    level: 'Advanced',
    duration: '5 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['GenAI', 'LLM', 'RAG'],
    lessons: [
      { title: 'Transformer Basics', order: 1, duration: 45 },
      { title: 'Prompt Engineering', order: 2, duration: 40 },
      { title: 'Vector Databases & RAG', order: 3, duration: 60 },
      { title: 'AI Agents', order: 4, duration: 55 }
    ]
  },
  {
    title: 'Node.js, Express & MongoDB Backend',
    description: 'Design secure REST APIs, JWT & OAuth authentication, and scalable database schemas.',
    category: 'Development',
    level: 'Beginner',
    duration: '5 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['Node.js', 'Express', 'REST API'],
    lessons: [
      { title: 'REST Architecture', order: 1, duration: 40 },
      { title: 'MongoDB & Mongoose', order: 2, duration: 55 },
      { title: 'JWT & OAuth2', order: 3, duration: 60 },
      { title: 'API Security', order: 4, duration: 45 }
    ]
  },
  {
    title: 'Product Design & Interactive Prototyping',
    description: 'Turn user research into high-converting digital products with micro-interactions.',
    category: 'Design',
    level: 'Intermediate',
    duration: '5 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['Product Design', 'Prototyping', 'UX'],
    lessons: [
      { title: 'User Research', order: 1, duration: 40 },
      { title: 'Information Architecture', order: 2, duration: 45 },
      { title: 'Figma Auto-Layout', order: 3, duration: 55 },
      { title: 'Usability Testing', order: 4, duration: 45 }
    ]
  },
  {
    title: 'Cloud Computing & DevOps Fundamentals',
    description: 'Deploy containerized applications using Docker, GitHub Actions CI/CD, and AWS.',
    category: 'Development',
    level: 'Advanced',
    duration: '7 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['Docker', 'DevOps', 'Cloud'],
    lessons: [
      { title: 'Linux & Networking', order: 1, duration: 45 },
      { title: 'Docker Containers', order: 2, duration: 60 },
      { title: 'CI/CD Pipelines', order: 3, duration: 55 },
      { title: 'Cloud Deployment', order: 4, duration: 60 }
    ]
  },
  {
    title: 'SQL & Database Management Systems',
    description: 'Master relational database modeling, normalization, indexing, and complex SQL queries.',
    category: 'Data Science',
    level: 'Beginner',
    duration: '4 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=900&q=80',
    status: 'Published',
    tags: ['SQL', 'DBMS', 'Database'],
    lessons: [
      { title: 'ER Modeling', order: 1, duration: 40 },
      { title: 'Joins & Subqueries', order: 2, duration: 50 },
      { title: 'Normalization', order: 3, duration: 45 },
      { title: 'Query Optimization', order: 4, duration: 50 }
    ]
  },
  {
    title: 'Mobile App Development with React Native',
    description: 'Create cross-platform iOS and Android apps with smooth navigation and native APIs.',
    category: 'Development',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { title: 'Expo & Core Components', order: 1, duration: 45 },
      { title: 'Navigation', order: 2, duration: 50 },
      { title: 'API Integration', order: 3, duration: 55 },
      { title: 'Publishing Apps', order: 4, duration: 40 }
    ]
  },
  {
    title: 'Design Systems & Accessibility',
    description: 'Build scalable component libraries with WCAG accessibility and responsive tokens.',
    category: 'Design',
    level: 'Advanced',
    duration: '4 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { title: 'Design Tokens', order: 1, duration: 40 },
      { title: 'Component Architecture', order: 2, duration: 50 },
      { title: 'Color & Typography', order: 3, duration: 45 },
      { title: 'Accessibility Audits', order: 4, duration: 45 }
    ]
  },
  {
    title: 'Computer Vision with Python & OpenCV',
    description: 'Build image classification, object detection, and OCR pipelines from scratch.',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '6 weeks',
    instructor: admin._id,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
    lessons: [
      { title: 'Image Processing Basics', order: 1, duration: 45 },
      { title: 'CNNs in TensorFlow', order: 2, duration: 60 },
      { title: 'Object Detection', order: 3, duration: 65 },
      { title: 'Real-time Video Tracking', order: 4, duration: 55 }
    ]
  }
]);

await Quiz.insertMany([
  {
    course: courses[0]._id,
    title: 'Web Development Quick Quiz',
    createdBy: admin._id,
    questions: [
      {
        question: 'Which language styles web pages?',
        options: ['HTML', 'CSS', 'JavaScript', 'SQL'],
        correctIndex: 1,
        explanation: 'CSS styles and layouts web pages.'
      },
      {
        question: 'React is primarily a…',
        options: ['Database', 'UI library', 'Operating system', 'Compiler'],
        correctIndex: 1,
        explanation: 'React is a library for building user interfaces.'
      },
      {
        question: 'What is MongoDB?',
        options: ['A CSS framework', 'A document database', 'A browser', 'A testing tool'],
        correctIndex: 1,
        explanation: 'MongoDB stores data as flexible documents.'
      }
    ]
  },
  {
    course: courses[1]._id,
    title: 'Python & Data Science Challenge',
    createdBy: admin._id,
    questions: [
      {
        question: 'Which library is primarily used for DataFrames in Python?',
        options: ['Flask', 'Pandas', 'PyGame', 'Requests'],
        correctIndex: 1,
        explanation: 'Pandas provides fast DataFrame structures for data analysis.'
      },
      {
        question: 'Which algorithm is used for classification?',
        options: ['Linear Regression', 'Random Forest', 'K-Means', 'PCA'],
        correctIndex: 1,
        explanation: 'Random Forest is widely used for classification tasks.'
      }
    ]
  }
]);

await Assignment.insertMany([
  {
    course: courses[0]._id,
    title: 'Create a responsive landing page',
    description: 'Build a responsive landing page with navigation, hero section and cards. Submit a GitHub link.',
    dueDate: new Date(Date.now() + 7 * 86400000),
    totalMarks: 100,
    createdBy: admin._id
  },
  {
    course: courses[1]._id,
    title: 'Exploratory Data Analysis Report',
    description: 'Clean a dataset using Pandas and plot 3 key insights using Matplotlib or Seaborn.',
    dueDate: new Date(Date.now() + 10 * 86400000),
    totalMarks: 100,
    createdBy: admin._id
  }
]);

await Announcement.insertMany([
  {
    title: 'Welcome to EduSphere!',
    message: 'Explore 14+ curated courses, set a study plan, complete quizzes and track your progress.',
    createdBy: admin._id
  },
  {
    title: 'New AI & Full Stack Tracks Added',
    message: 'Check out Generative AI, Machine Learning Bootcamp, and React & Next.js Mastery in Explore Courses.',
    createdBy: admin._id
  }
]);

console.log(`Seed completed! Inserted ${courses.length} courses. Admin: admin@edusphere.demo / Admin123!`);
process.exit(0);