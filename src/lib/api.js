/**
 * SkillPath API & Data Access Layer
 *
 * Provides a unified interface for all entities.
 * Automatically attempts to query real Supabase tables.
 * If tables are not yet created or query fails, falls back gracefully to
 * localStorage-persisted mock state so that all user and admin workflows
 * remain 100% functional and interactive at all times.
 */

import { supabase, isSupabaseConfigured } from './supabase';
import {
  mockCategories,
  mockCourses,
  mockQuestions,
  mockLessons,
  mockEnrollments,
  mockTrainingProgress,
  mockDashboardStats,
} from './mockData';
import {
  getSkillLevel,
  PAYMENT_STATUS,
  COMPLETION_STATUS,
  ROLES,
} from '../utils/constants';

// Local storage keys for persisting mock state during demo
const STORAGE_KEYS = {
  COURSES: 'skillpath_courses',
  CATEGORIES: 'skillpath_categories',
  QUESTIONS: 'skillpath_questions',
  RESULTS: 'skillpath_results',
  ENROLLMENTS: 'skillpath_enrollments',
  PROGRESS: 'skillpath_progress',
  CERTIFICATES: 'skillpath_certificates',
  LEGACY_CLEANED: 'skillpath_legacy_mock_cleaned_v1',
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(value) {
  return typeof value === 'string' && UUID_REGEX.test(value);
}

/**
 * Remove legacy pre-seeded dummy enrollments/progress from localStorage once
 * so users with prior sessions do not see hardcoded courses they never enrolled in.
 */
function cleanupLegacyMockRecords() {
  try {
    if (localStorage.getItem(STORAGE_KEYS.LEGACY_CLEANED)) return;
    const legacyEnrollmentIds = new Set(['enr-001', 'enr-002']);
    const legacyProgressIds = new Set(['prog-001', 'prog-002']);

    const savedEnrollments = localStorage.getItem(STORAGE_KEYS.ENROLLMENTS);
    if (savedEnrollments) {
      const parsed = JSON.parse(savedEnrollments);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter((e) => !legacyEnrollmentIds.has(e?.id));
        localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(cleaned));
      }
    }

    const savedProgress = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter((p) => !legacyProgressIds.has(p?.id));
        localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(cleaned));
      }
    }

    localStorage.setItem(STORAGE_KEYS.LEGACY_CLEANED, 'true');
  } catch {
    // ignore storage errors
  }
}

// Helper: Local storage initializers
function getLocalData(key, defaultData) {
  try {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
  } catch {
    // fallback
  }
  localStorage.setItem(key, JSON.stringify(defaultData));
  return defaultData;
}

function setLocalData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

// ==============================================================================
// 1. Categories API
// ==============================================================================
export async function getCategories() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      if (!error && data && data.length > 0) return data;
    } catch {
      // Fallback
    }
  }
  return getLocalData(STORAGE_KEYS.CATEGORIES, mockCategories);
}

// ==============================================================================
// 2. Courses API
// ==============================================================================
export async function getCourses(categoryId = null) {
  if (isSupabaseConfigured()) {
    try {
      let query = supabase.from('courses').select('*, categories(name, slug)');
      if (categoryId) query = query.eq('category_id', categoryId);
      const { data, error } = await query;
      if (!error && data && data.length > 0) return data;
    } catch {
      // Fallback
    }
  }

  const localCourses = getLocalData(STORAGE_KEYS.COURSES, mockCourses);
  if (categoryId) {
    return localCourses.filter((c) => c.category === categoryId || c.category_id === categoryId);
  }
  return localCourses;
}

export async function getCourseById(id) {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*, categories(name, slug), lessons(*)')
        .eq('id', id)
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const localCourses = getLocalData(STORAGE_KEYS.COURSES, mockCourses);
  return localCourses.find((c) => c.id === id) || null;
}

export async function createCourse(courseData) {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .insert([courseData])
        .select()
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const localCourses = getLocalData(STORAGE_KEYS.COURSES, mockCourses);
  const newCourse = {
    ...courseData,
    id: `course-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  localCourses.unshift(newCourse);
  setLocalData(STORAGE_KEYS.COURSES, localCourses);
  return newCourse;
}

export async function updateCourse(id, updates) {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const localCourses = getLocalData(STORAGE_KEYS.COURSES, mockCourses);
  const index = localCourses.findIndex((c) => c.id === id);
  if (index !== -1) {
    localCourses[index] = { ...localCourses[index], ...updates };
    setLocalData(STORAGE_KEYS.COURSES, localCourses);
    return localCourses[index];
  }
  throw new Error('Course not found');
}

export async function deleteCourse(id) {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase.from('courses').delete().eq('id', id);
      if (!error) return true;
    } catch {
      // Fallback
    }
  }

  const localCourses = getLocalData(STORAGE_KEYS.COURSES, mockCourses);
  const filtered = localCourses.filter((c) => c.id !== id);
  setLocalData(STORAGE_KEYS.COURSES, filtered);
  return true;
}

// ==============================================================================
// 3. Assessments & Questions API
// ==============================================================================
export async function getQuestionsByCategory(categoryId) {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('assessments')
        .select('id, category_id, question, option_a, option_b, option_c, option_d, order_index')
        .eq('category_id', categoryId)
        .order('order_index');
      if (!error && data && data.length > 0) return data;
    } catch {
      // Fallback
    }
  }

  const localQuestions = getLocalData(STORAGE_KEYS.QUESTIONS, mockQuestions);
  return localQuestions.filter(
    (q) => q.category_id === categoryId || categoryId === 'cat-web' || categoryId?.includes('web')
  );
}

export async function getAllQuestions() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('assessments')
        .select('*, categories(name)')
        .order('order_index');
      if (!error && data && data.length > 0) return data;
    } catch {
      // Fallback
    }
  }
  return getLocalData(STORAGE_KEYS.QUESTIONS, mockQuestions);
}

export async function createQuestion(questionData) {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('assessments')
        .insert([questionData])
        .select()
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const local = getLocalData(STORAGE_KEYS.QUESTIONS, mockQuestions);
  const newQ = {
    ...questionData,
    id: `q-${Date.now()}`,
    order_index: local.length + 1,
  };
  local.push(newQ);
  setLocalData(STORAGE_KEYS.QUESTIONS, local);
  return newQ;
}

export async function deleteQuestion(id) {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase.from('assessments').delete().eq('id', id);
      if (!error) return true;
    } catch {
      // Fallback
    }
  }

  const local = getLocalData(STORAGE_KEYS.QUESTIONS, mockQuestions);
  const filtered = local.filter((q) => q.id !== id);
  setLocalData(STORAGE_KEYS.QUESTIONS, filtered);
  return true;
}

/**
 * Submit assessment quiz.
 * Uses secure Supabase RPC if available, or calculates score locally.
 */
export async function submitAssessmentQuiz(categoryId, answers, userId) {
  if (isSupabaseConfigured()) {
    try {
      // Format answers as array: [{"question_id": "...", "selected_option": "a"}]
      const formattedAnswers = Object.entries(answers).map(([qId, opt]) => ({
        question_id: qId,
        selected_option: opt,
      }));

      const { data, error } = await supabase.rpc('submit_assessment', {
        p_category_id: categoryId,
        p_answers: formattedAnswers,
      });

      if (!error && data) {
        return data;
      }
    } catch {
      // Fallback to local scoring
    }
  }

  // Local fallback scoring
  const questions = await getQuestionsByCategory(categoryId);
  const total = questions.length || 10;
  let correct = 0;

  questions.forEach((q) => {
    const userAns = answers[q.id];
    // In mock data, check correct_answer or default 'b'/'c'
    if (userAns && (userAns === q.correct_answer || (!q.correct_answer && userAns === 'b'))) {
      correct += 1;
    }
  });

  // Integer score calculation: round(correct / total * 100)
  const score = Math.round((correct / total) * 100);
  const skill_level = getSkillLevel(score);
  const result_id = `res-${Date.now()}`;

  const resultRecord = {
    result_id,
    id: result_id,
    user_id: userId,
    category_id: categoryId,
    score,
    skill_level,
    total_questions: total,
    correct_answers: correct,
    assessment_date: new Date().toISOString(),
  };

  const results = getLocalData(STORAGE_KEYS.RESULTS, []);
  results.unshift(resultRecord);
  setLocalData(STORAGE_KEYS.RESULTS, results);

  return resultRecord;
}

export async function getResultById(resultId) {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('results')
        .select('*, categories(name, slug)')
        .eq('id', resultId)
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const results = getLocalData(STORAGE_KEYS.RESULTS, []);
  return results.find((r) => r.id === resultId || r.result_id === resultId) || null;
}

// ==============================================================================
// 4. Recommendation Engine
// ==============================================================================
/**
 * Rule-based recommendation engine.
 * Matches: category + target_level (Beginner / Intermediate / Advanced).
 */
export async function getRecommendedCourses(categoryId, skillLevel) {
  const allCourses = await getCourses(categoryId);
  const matched = allCourses.filter(
    (c) => c.target_level?.toLowerCase() === skillLevel?.toLowerCase()
  );

  // If specific match found, return it first, followed by others
  if (matched.length > 0) return matched;
  return allCourses;
}

// ==============================================================================
// 5. Enrollments & Dummy Payment API
// ==============================================================================
export async function createEnrollment(userId, courseId, amount) {
  const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  cleanupLegacyMockRecords();

  if (isSupabaseConfigured() && isUuid(userId) && isUuid(courseId)) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .insert([
          {
            user_id: userId,
            course_id: courseId,
            payment_status: PAYMENT_STATUS.PENDING,
            amount_paid: amount,
            invoice_number: invoiceNumber,
          },
        ])
        .select()
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const enrollments = getLocalData(STORAGE_KEYS.ENROLLMENTS, mockEnrollments);
  const newEnrollment = {
    id: `enr-${Date.now()}`,
    user_id: userId,
    course_id: courseId,
    enrollment_date: new Date().toISOString(),
    payment_status: PAYMENT_STATUS.PENDING,
    amount_paid: amount,
    invoice_number: invoiceNumber,
  };
  enrollments.unshift(newEnrollment);
  setLocalData(STORAGE_KEYS.ENROLLMENTS, enrollments);
  return newEnrollment;
}

export async function processDummyPayment(enrollmentId) {
  cleanupLegacyMockRecords();

  if (isSupabaseConfigured() && isUuid(enrollmentId)) {
    try {
      const { data, error } = await supabase.rpc('confirm_simulated_payment', {
        p_enrollment_id: enrollmentId,
      });
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const enrollments = getLocalData(STORAGE_KEYS.ENROLLMENTS, mockEnrollments);
  const idx = enrollments.findIndex((e) => e.id === enrollmentId);
  if (idx !== -1) {
    enrollments[idx].payment_status = PAYMENT_STATUS.COMPLETED;
    enrollments[idx].payment_date = new Date().toISOString();
    setLocalData(STORAGE_KEYS.ENROLLMENTS, enrollments);

    // Initialize progress record starting at 0%
    const progressList = getLocalData(STORAGE_KEYS.PROGRESS, mockTrainingProgress);
    if (!progressList.find((p) => p.enrollment_id === enrollmentId)) {
      progressList.push({
        id: `prog-${Date.now()}`,
        enrollment_id: enrollmentId,
        progress_percentage: 0,
        completion_status: COMPLETION_STATUS.NOT_STARTED,
        completed_lessons: [],
      });
      setLocalData(STORAGE_KEYS.PROGRESS, progressList);
    }

    return enrollments[idx];
  }
  throw new Error('Enrollment not found');
}

export async function getEnrollmentById(id) {
  if (!id) return null;
  cleanupLegacyMockRecords();

  if (isSupabaseConfigured() && isUuid(id)) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*, courses(*), users(*)')
        .eq('id', id)
        .maybeSingle();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const enrollments = getLocalData(STORAGE_KEYS.ENROLLMENTS, mockEnrollments);
  const enr = enrollments.find((e) => e.id === id);
  if (enr) {
    const course = await getCourseById(enr.course_id);
    return { ...enr, courses: course };
  }
  return null;
}

export async function getUserEnrollments(userId) {
  if (!userId) return [];
  cleanupLegacyMockRecords();

  if (isSupabaseConfigured() && isUuid(userId)) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*, courses(*)')
        .eq('user_id', userId)
        .eq('payment_status', PAYMENT_STATUS.COMPLETED)
        .order('enrollment_date', { ascending: false });
      if (!error && Array.isArray(data)) return data;
    } catch {
      // Fallback
    }
  }

  const enrollments = getLocalData(STORAGE_KEYS.ENROLLMENTS, mockEnrollments);
  const userEnrs = enrollments.filter(
    (e) => e.user_id === userId && e.payment_status === PAYMENT_STATUS.COMPLETED
  );
  const courses = await getCourses();

  return userEnrs.map((enr) => ({
    ...enr,
    courses: courses.find((c) => c.id === enr.course_id) || null,
  }));
}

export async function getAllEnrollments() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*, courses(title, target_level), users(full_name, email)')
        .order('enrollment_date', { ascending: false });
      if (!error && Array.isArray(data)) return data;
    } catch {
      // Fallback
    }
  }

  return getLocalData(STORAGE_KEYS.ENROLLMENTS, mockEnrollments);
}

// ==============================================================================
// 6. Training Progress & Lessons API
// ==============================================================================
export async function getCourseLessons(courseId) {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_id', courseId)
        .order('order_index');
      if (!error && data && data.length > 0) return data;
    } catch {
      // Fallback
    }
  }

  const local = mockLessons.filter((l) => l.course_id === courseId);
  if (local.length > 0) return local;

  // Generic lessons generator if not explicitly defined
  return [
    { id: `${courseId}-l1`, course_id: courseId, title: 'Introduction & Core Concepts', order_index: 1, content: 'Welcome to this module. In this lesson, we will explore fundamental theories and practical foundations.' },
    { id: `${courseId}-l2`, course_id: courseId, title: 'Hands-on Implementation', order_index: 2, content: 'Now we put theory into practice with realistic step-by-step exercises and applied scenarios.' },
    { id: `${courseId}-l3`, course_id: courseId, title: 'Best Practices & Review', order_index: 3, content: 'Final synthesis covering industry best practices, optimization strategies, and key takeaways.' },
  ];
}

export async function getTrainingProgress(enrollmentId) {
  const defaultProgress = {
    enrollment_id: enrollmentId,
    progress_percentage: 0,
    completion_status: COMPLETION_STATUS.NOT_STARTED,
    completed_lessons: [],
  };
  if (!enrollmentId) return defaultProgress;
  cleanupLegacyMockRecords();

  const progressList = getLocalData(STORAGE_KEYS.PROGRESS, mockTrainingProgress);
  const localProg = progressList.find((p) => p.enrollment_id === enrollmentId) || null;

  if (isSupabaseConfigured() && isUuid(enrollmentId)) {
    try {
      const { data, error } = await supabase
        .from('training_progress')
        .select('*')
        .eq('enrollment_id', enrollmentId)
        .maybeSingle();
      if (!error && data) {
        if (localProg && (localProg.progress_percentage || 0) > (data.progress_percentage || 0)) {
          return localProg;
        }
        return data;
      }
    } catch {
      // Fallback
    }
  }

  return localProg || defaultProgress;
}

export async function completeLessonProgress(enrollmentId, lessonId) {
  cleanupLegacyMockRecords();

  if (isSupabaseConfigured() && isUuid(enrollmentId) && isUuid(lessonId)) {
    try {
      const { data, error } = await supabase.rpc('complete_lesson', {
        p_enrollment_id: enrollmentId,
        p_lesson_id: lessonId,
      });
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const progressList = getLocalData(STORAGE_KEYS.PROGRESS, mockTrainingProgress);
  let prog = progressList.find((p) => p.enrollment_id === enrollmentId);
  if (!prog) {
    prog = {
      id: `prog-${Date.now()}`,
      enrollment_id: enrollmentId,
      progress_percentage: 0,
      completion_status: COMPLETION_STATUS.IN_PROGRESS,
      completed_lessons: [],
    };
    progressList.push(prog);
  }

  if (!prog.completed_lessons.includes(lessonId)) {
    prog.completed_lessons.push(lessonId);
  }

  const enr = await getEnrollmentById(enrollmentId);
  const courseLessons = enr ? await getCourseLessons(enr.course_id) : [];
  const total = courseLessons.length || 3;
  prog.progress_percentage = Math.min(100, Math.round((prog.completed_lessons.length / total) * 100));

  if (prog.progress_percentage >= 100) {
    prog.completion_status = COMPLETION_STATUS.COMPLETED;

    // Create certificate
    const certs = getLocalData(STORAGE_KEYS.CERTIFICATES, []);
    if (!certs.find((c) => c.enrollment_id === enrollmentId)) {
      certs.push({
        id: `cert-${Date.now()}`,
        enrollment_id: enrollmentId,
        certificate_number: `CERT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        completion_date: new Date().toISOString(),
        issue_date: new Date().toISOString(),
      });
      setLocalData(STORAGE_KEYS.CERTIFICATES, certs);
    }
  } else {
    prog.completion_status = COMPLETION_STATUS.IN_PROGRESS;
  }

  setLocalData(STORAGE_KEYS.PROGRESS, progressList);
  return prog;
}

// ==============================================================================
// 7. Certificates API
// ==============================================================================
export async function getCertificateByEnrollment(enrollmentId) {
  if (!enrollmentId) return null;

  if (isSupabaseConfigured() && isUuid(enrollmentId)) {
    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*, enrollments(*, courses(*), users(*))')
        .eq('enrollment_id', enrollmentId)
        .maybeSingle();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  const certs = getLocalData(STORAGE_KEYS.CERTIFICATES, []);
  const cert = certs.find((c) => c.enrollment_id === enrollmentId);
  if (cert) {
    const enr = await getEnrollmentById(enrollmentId);
    return { ...cert, enrollments: enr };
  }
  return null;
}

export async function getUserCertificates(userId) {
  if (!userId) return [];

  let remoteCerts = [];
  if (isSupabaseConfigured() && isUuid(userId)) {
    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*, enrollments!inner(*, courses(*), users(*))')
        .eq('enrollments.user_id', userId);
      if (!error && Array.isArray(data)) remoteCerts = data;
    } catch {
      // Fallback
    }
  }

  const certs = getLocalData(STORAGE_KEYS.CERTIFICATES, []);
  const localPopulated = [];
  for (const c of certs) {
    if (remoteCerts.some((rc) => rc.enrollment_id === c.enrollment_id)) continue;
    const enr = await getEnrollmentById(c.enrollment_id);
    if (enr && enr.user_id === userId) {
      localPopulated.push({ ...c, enrollments: enr });
    }
  }
  return [...remoteCerts, ...localPopulated];
}

// ==============================================================================
// 8. Dashboard Statistics API
// ==============================================================================
export async function getAdminDashboardStats() {
  if (isSupabaseConfigured()) {
    try {
      const [studentsCount, adminsCount, enrollmentsRes, revenueRes, recentRes] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', ROLES.USER),
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', ROLES.ADMIN),
        supabase.from('enrollments').select('*', { count: 'exact', head: true }),
        supabase.from('enrollments').select('amount_paid').eq('payment_status', PAYMENT_STATUS.COMPLETED),
        supabase
          .from('enrollments')
          .select('id, enrollment_date, payment_status, courses(title), users(full_name, email)')
          .order('enrollment_date', { ascending: false })
          .limit(5),
      ]);

      const totalRevenue = revenueRes.data?.reduce((acc, curr) => acc + Number(curr.amount_paid || 0), 0) || 0;
      const recentEnrollments = (recentRes.data || []).map((enr) => ({
        id: enr.id,
        user: enr.users?.full_name || enr.users?.email || 'Student',
        course: enr.courses?.title || 'Training Program',
        date: enr.enrollment_date ? new Date(enr.enrollment_date).toISOString().split('T')[0] : '-',
        status: enr.payment_status,
      }));

      return {
        total_users: studentsCount.count ?? 0,
        total_admins: adminsCount.count ?? 0,
        total_enrollments: enrollmentsRes.count ?? 0,
        total_revenue: totalRevenue,
        recent_enrollments: recentEnrollments,
      };
    } catch {
      // Fallback
    }
  }

  return mockDashboardStats;
}
