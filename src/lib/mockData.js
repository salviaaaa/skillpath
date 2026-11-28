/**
 * SkillPath Mock Data
 *
 * Used during development before Supabase is connected.
 * This data matches the proposal's data model and wireframe examples.
 * Replace with real Supabase queries in Phase 2.
 */

import { SKILL_LEVELS, PAYMENT_STATUS } from '../utils/constants';

// ============================================
// Users
// ============================================
export const mockUsers = [
  {
    id: 'user-001',
    full_name: 'User 1',
    email: 'user1@example.com',
    role: 'user',
    created_at: '2026-01-15T08:00:00Z',
  },
  {
    id: 'admin-001',
    full_name: 'Admin',
    email: 'admin@skillpath.local',
    role: 'admin',
    created_at: '2026-01-01T00:00:00Z',
  },
];

// ============================================
// Assessment Categories
// ============================================
export const mockCategories = [
  {
    id: 'cat-web',
    name: 'Web Development',
    description: 'Test your knowledge of HTML, CSS, JavaScript, and modern web frameworks.',
    icon: 'Code',
    question_count: 10,
  },
  {
    id: 'cat-data',
    name: 'Data Analysis',
    description: 'Assess your skills in data processing, statistics, and visualization.',
    icon: 'BarChart3',
    question_count: 10,
  },
  {
    id: 'cat-uxui',
    name: 'UX/UI Design',
    description: 'Evaluate your understanding of user experience principles and interface design.',
    icon: 'Palette',
    question_count: 10,
  },
];

// ============================================
// Assessment Questions (sample for Web Development)
// ============================================
export const mockQuestions = [
  {
    id: 'q-web-01',
    category_id: 'cat-web',
    question: 'What is the primary purpose of CSS?',
    option_a: 'To define the structure of web pages',
    option_b: 'To style and layout web pages',
    option_c: 'To add interactivity to web pages',
    option_d: 'To manage databases',
    correct_answer: 'b',
    order_index: 1,
  },
  {
    id: 'q-web-02',
    category_id: 'cat-web',
    question: 'Which HTML element is used for the largest heading?',
    option_a: '<heading>',
    option_b: '<h6>',
    option_c: '<h1>',
    option_d: '<head>',
    correct_answer: 'c',
    order_index: 2,
  },
  {
    id: 'q-web-03',
    category_id: 'cat-web',
    question: 'What does DOM stand for?',
    option_a: 'Document Object Model',
    option_b: 'Display Object Management',
    option_c: 'Digital Ordinance Model',
    option_d: 'Data Object Manipulation',
    correct_answer: 'a',
    order_index: 3,
  },
  {
    id: 'q-web-04',
    category_id: 'cat-web',
    question: 'Which JavaScript method is used to select an element by its ID?',
    option_a: 'document.querySelector()',
    option_b: 'document.getElementById()',
    option_c: 'document.getElement()',
    option_d: 'document.selectById()',
    correct_answer: 'b',
    order_index: 4,
  },
  {
    id: 'q-web-05',
    category_id: 'cat-web',
    question: 'A React component must return a single root element.',
    option_a: 'True, but you can use Fragment',
    option_b: 'False, you can return multiple elements',
    option_c: 'Only in class components',
    option_d: 'Only in function components',
    correct_answer: 'a',
    order_index: 5,
  },
  {
    id: 'q-web-06',
    category_id: 'cat-web',
    question: 'What is the correct syntax for a CSS class selector?',
    option_a: '#classname',
    option_b: '.classname',
    option_c: '*classname',
    option_d: 'classname()',
    correct_answer: 'b',
    order_index: 6,
  },
  {
    id: 'q-web-07',
    category_id: 'cat-web',
    question: 'Which HTTP method is typically used to submit form data?',
    option_a: 'GET',
    option_b: 'PUT',
    option_c: 'POST',
    option_d: 'DELETE',
    correct_answer: 'c',
    order_index: 7,
  },
  {
    id: 'q-web-08',
    category_id: 'cat-web',
    question: 'What does API stand for?',
    option_a: 'Application Programming Interface',
    option_b: 'Advanced Program Integration',
    option_c: 'Automated Protocol Interface',
    option_d: 'Application Process Integration',
    correct_answer: 'a',
    order_index: 8,
  },
  {
    id: 'q-web-09',
    category_id: 'cat-web',
    question: 'Which tool is used to manage JavaScript packages?',
    option_a: 'pip',
    option_b: 'npm',
    option_c: 'brew',
    option_d: 'apt',
    correct_answer: 'b',
    order_index: 9,
  },
  {
    id: 'q-web-10',
    category_id: 'cat-web',
    question: 'What is the purpose of responsive web design?',
    option_a: 'To make websites load faster',
    option_b: 'To add animations to websites',
    option_c: 'To adapt layouts to different screen sizes',
    option_d: 'To improve SEO ranking',
    correct_answer: 'c',
    order_index: 10,
  },
];

// ============================================
// Courses
// ============================================
export const mockCourses = [
  {
    id: 'course-001',
    title: 'Web Development Fundamentals',
    description: 'Learn the basics of HTML, CSS, and JavaScript to build your first website.',
    price: 250.00,
    target_level: SKILL_LEVELS.BEGINNER,
    category: 'cat-web',
    duration: '4 Weeks',
    lessons_count: 3,
    created_at: '2026-01-10T00:00:00Z',
  },
  {
    id: 'course-002',
    title: 'Intermediate Web Development',
    description: 'Deepen your understanding of web development with React and modern tooling.',
    price: 350.00,
    target_level: SKILL_LEVELS.INTERMEDIATE,
    category: 'cat-web',
    duration: '6 Weeks',
    lessons_count: 3,
    created_at: '2026-01-10T00:00:00Z',
  },
  {
    id: 'course-003',
    title: 'Advanced Web Development',
    description: 'Master advanced concepts including performance optimization, testing, and deployment strategies.',
    price: 450.00,
    target_level: SKILL_LEVELS.ADVANCED,
    category: 'cat-web',
    duration: '8 Weeks',
    lessons_count: 3,
    created_at: '2026-01-10T00:00:00Z',
  },
  {
    id: 'course-004',
    title: 'Data Analysis Fundamentals',
    description: 'Introduction to data analysis concepts, tools, and basic statistical methods.',
    price: 300.00,
    target_level: SKILL_LEVELS.BEGINNER,
    category: 'cat-data',
    duration: '4 Weeks',
    lessons_count: 3,
    created_at: '2026-01-12T00:00:00Z',
  },
  {
    id: 'course-005',
    title: 'UX/UI Design Basics',
    description: 'Learn the fundamentals of user experience and user interface design principles.',
    price: 280.00,
    target_level: SKILL_LEVELS.BEGINNER,
    category: 'cat-uxui',
    duration: '4 Weeks',
    lessons_count: 3,
    created_at: '2026-01-14T00:00:00Z',
  },
];

// ============================================
// Lessons (for training progress)
// ============================================
export const mockLessons = [
  // Web Dev Fundamentals (course-001)
  { id: 'lesson-001', course_id: 'course-001', title: 'HTML Basics', order_index: 1, content: 'Learn the fundamentals of HTML including elements, attributes, and document structure.' },
  { id: 'lesson-002', course_id: 'course-001', title: 'CSS Styling', order_index: 2, content: 'Understand CSS selectors, properties, and the box model for styling web pages.' },
  { id: 'lesson-003', course_id: 'course-001', title: 'JavaScript Introduction', order_index: 3, content: 'Get started with JavaScript variables, functions, and DOM manipulation.' },

  // Advanced Web Dev (course-003)
  { id: 'lesson-004', course_id: 'course-003', title: 'Performance Optimization', order_index: 1, content: 'Learn techniques for optimizing web application performance including lazy loading and code splitting.' },
  { id: 'lesson-005', course_id: 'course-003', title: 'Component Architecture', order_index: 2, content: 'Design scalable component architectures using composition patterns and state management.' },
  { id: 'lesson-006', course_id: 'course-003', title: 'Deployment Strategies', order_index: 3, content: 'Understand CI/CD pipelines, containerization, and cloud deployment options.' },
];

// ============================================
// Sample Enrollments (empty by default — populated dynamically via user enrollment)
// ============================================
export const mockEnrollments = [];

// ============================================
// Sample Training Progress (empty by default — starts at 0% on enrollment)
// ============================================
export const mockTrainingProgress = [];

// ============================================
// Admin Dashboard Stats
// ============================================
export const mockDashboardStats = {
  total_users: 1250,
  total_admins: 1,
  total_enrollments: 428,
  total_revenue: 126600.00,
  recent_enrollments: [
    { user: 'Fahmad Fauzi', course: 'Advanced Web Development', date: '2026-05-15', status: PAYMENT_STATUS.COMPLETED },
    { user: 'Siti Nurhaliza', course: 'Data Analysis Fundamentals', date: '2026-05-14', status: PAYMENT_STATUS.COMPLETED },
    { user: 'Ahmad Razak', course: 'Intermediate Web Development', date: '2026-05-13', status: PAYMENT_STATUS.PENDING },
    { user: 'Nurul Aisyah', course: 'UX/UI Design Basics', date: '2026-05-12', status: PAYMENT_STATUS.COMPLETED },
  ],
};
