/**
 * SkillPath Application Constants
 * Centralized configuration for business rules and status values.
 */

// App info
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'SkillPath';
export const CURRENCY_SYMBOL = import.meta.env.VITE_CURRENCY_SYMBOL || 'RM';
export const CURRENCY_CODE = import.meta.env.VITE_CURRENCY_CODE || 'MYR';

// User Roles
export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

// Skill Levels — thresholds are inclusive (integer score)
// 0–40: Beginner, 41–75: Intermediate, 76–100: Advanced
export const SKILL_LEVELS = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
};

export const SCORE_THRESHOLDS = [
  { min: 0, max: 40, level: SKILL_LEVELS.BEGINNER },
  { min: 41, max: 75, level: SKILL_LEVELS.INTERMEDIATE },
  { min: 76, max: 100, level: SKILL_LEVELS.ADVANCED },
];

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
};

// Enrollment Status
export const ENROLLMENT_STATUS = {
  PENDING: 'pending',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Training Completion Status
export const COMPLETION_STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
};

// Assessment Categories (from wireframe - Admin can manage these)
export const DEFAULT_CATEGORIES = [
  { id: 'web-development', name: 'Web Development', icon: 'Code' },
  { id: 'data-analysis', name: 'Data Analysis', icon: 'BarChart3' },
  { id: 'ux-ui-design', name: 'UX/UI Design', icon: 'Palette' },
];

// Route Paths
export const ROUTES = {
  // Public
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',

  // User
  DASHBOARD: '/dashboard',
  ASSESSMENT: '/assessment',
  ASSESSMENT_CATEGORY: '/assessment/category',
  ASSESSMENT_QUIZ: '/assessment/quiz/:categoryId',
  ASSESSMENT_RESULT: '/assessment/result/:attemptId',
  RECOMMENDATIONS: '/recommendations/:attemptId',
  COURSE_DETAIL: '/courses/:courseId',
  ENROLLMENT: '/enrollment/:courseId',
  PAYMENT: '/payment/:enrollmentId',
  PAYMENT_SUCCESS: '/payment/success/:enrollmentId',
  MY_TRAINING: '/my-training',
  TRAINING_DETAIL: '/my-training/:enrollmentId',
  TRAINING_LESSON: '/my-training/:enrollmentId/lesson/:lessonId',
  MY_CERTIFICATES: '/certificates',
  CERTIFICATE_VIEW: '/certificates/:certificateId',
  PROFILE: '/profile',

  // Admin
  ADMIN_DASHBOARD: '/admin',
  ADMIN_COURSES: '/admin/courses',
  ADMIN_COURSE_NEW: '/admin/courses/new',
  ADMIN_COURSE_EDIT: '/admin/courses/:courseId/edit',
  ADMIN_ASSESSMENT: '/admin/assessment',
  ADMIN_ASSESSMENT_NEW: '/admin/assessment/new',
  ADMIN_ENROLLMENT: '/admin/enrollment',
  ADMIN_ENROLLMENT_DETAIL: '/admin/enrollment/:enrollmentId',
};

/**
 * Get skill level from integer score.
 * @param {number} score - Integer score 0-100
 * @returns {string} Skill level name
 */
export function getSkillLevel(score) {
  const intScore = Math.round(score);
  const threshold = SCORE_THRESHOLDS.find(
    (t) => intScore >= t.min && intScore <= t.max
  );
  return threshold ? threshold.level : SKILL_LEVELS.BEGINNER;
}

/**
 * Format currency value.
 * @param {number} amount
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount) {
  return `${CURRENCY_SYMBOL} ${Number(amount).toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
