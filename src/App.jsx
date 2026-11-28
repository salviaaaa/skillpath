import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ROUTES, ROLES } from './utils/constants';

// Layouts
import UserLayout from './components/layout/UserLayout';
import AdminLayout from './components/layout/AdminLayout';

// Guards
import ProtectedRoute from './components/guards/ProtectedRoute';

// Auth Pages
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';

// User Pages
import DashboardPage from './features/dashboard/DashboardPage';
import CategorySelectionPage from './features/assessment/CategorySelectionPage';
import QuizPage from './features/assessment/QuizPage';
import ResultPage from './features/assessment/ResultPage';
import RecommendationsPage from './features/recommendations/RecommendationsPage';
import CourseDetailPage from './features/courses/CourseDetailPage';
import EnrollmentSummaryPage from './features/enrollment/EnrollmentSummaryPage';
import DummyPaymentPage from './features/payment/DummyPaymentPage';
import PaymentSuccessPage from './features/payment/PaymentSuccessPage';
import MyTrainingPage from './features/training/MyTrainingPage';
import TrainingDetailPage from './features/training/TrainingDetailPage';
import MyCertificatesPage from './features/certificates/MyCertificatesPage';
import CertificateViewPage from './features/certificates/CertificateViewPage';
import ProfilePage from './features/profile/ProfilePage';

// Admin Pages
import AdminDashboardPage from './features/admin/AdminDashboardPage';
import CourseListPage from './features/admin/CourseListPage';
import AssessmentConfigPage from './features/admin/AssessmentConfigPage';
import EnrollmentMonitoringPage from './features/admin/EnrollmentMonitoringPage';

// 404
import PlaceholderPage from './components/common/PlaceholderPage';

/**
 * RootRedirect — sends "/" to the correct dashboard based on user role.
 * Admins go to /admin, regular users go to /dashboard.
 */
function RootRedirect() {
  const { isAuthenticated, isAdmin, loading, profile } = useAuth();

  if (loading || (isAuthenticated && !profile)) {
    return null; // wait for auth to resolve
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Navigate to={isAdmin ? ROUTES.ADMIN_DASHBOARD : ROUTES.DASHBOARD} replace />;
}

/**
 * App — Root router component.
 * Complete end-to-end routing for all User and Admin workflows.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ===================== Public Routes ===================== */}
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

          {/* Root redirect — handled dynamically based on role */}
          <Route path="/" element={<RootRedirect />} />

          {/* ===================== User Routes ===================== */}
          <Route
            element={
              <ProtectedRoute requiredRole={ROLES.USER}>
                <UserLayout />
              </ProtectedRoute>
            }
          >
            <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />

            {/* Assessment Flow */}
            <Route path={ROUTES.ASSESSMENT} element={<CategorySelectionPage />} />
            <Route path={ROUTES.ASSESSMENT_CATEGORY} element={<CategorySelectionPage />} />
            <Route path={ROUTES.ASSESSMENT_QUIZ} element={<QuizPage />} />
            <Route path={ROUTES.ASSESSMENT_RESULT} element={<ResultPage />} />

            {/* Recommendation & Course Detail */}
            <Route path={ROUTES.RECOMMENDATIONS} element={<RecommendationsPage />} />
            <Route path={ROUTES.COURSE_DETAIL} element={<CourseDetailPage />} />

            {/* Enrollment & Simulated Payment */}
            <Route path={ROUTES.ENROLLMENT} element={<EnrollmentSummaryPage />} />
            <Route path={ROUTES.PAYMENT} element={<DummyPaymentPage />} />
            <Route path={ROUTES.PAYMENT_SUCCESS} element={<PaymentSuccessPage />} />

            {/* Training & Lessons */}
            <Route path={ROUTES.MY_TRAINING} element={<MyTrainingPage />} />
            <Route path={ROUTES.TRAINING_DETAIL} element={<TrainingDetailPage />} />
            <Route path={ROUTES.TRAINING_LESSON} element={<TrainingDetailPage />} />

            {/* Certificates */}
            <Route path={ROUTES.MY_CERTIFICATES} element={<MyCertificatesPage />} />
            <Route path={ROUTES.CERTIFICATE_VIEW} element={<CertificateViewPage />} />

            {/* User Profile */}
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          </Route>

          {/* ===================== Admin Routes ===================== */}
          <Route
            element={
              <ProtectedRoute requiredRole={ROLES.ADMIN}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboardPage />} />

            {/* Course Management */}
            <Route path={ROUTES.ADMIN_COURSES} element={<CourseListPage />} />
            <Route path={ROUTES.ADMIN_COURSE_NEW} element={<CourseListPage />} />
            <Route path={ROUTES.ADMIN_COURSE_EDIT} element={<CourseListPage />} />

            {/* Assessment Configuration */}
            <Route path={ROUTES.ADMIN_ASSESSMENT} element={<AssessmentConfigPage />} />
            <Route path={ROUTES.ADMIN_ASSESSMENT_NEW} element={<AssessmentConfigPage />} />

            {/* Enrollment Monitoring */}
            <Route path={ROUTES.ADMIN_ENROLLMENT} element={<EnrollmentMonitoringPage />} />
            <Route path={ROUTES.ADMIN_ENROLLMENT_DETAIL} element={<EnrollmentMonitoringPage />} />
          </Route>

          {/* ===================== 404 ===================== */}
          <Route
            path="*"
            element={<PlaceholderPage title="Page Not Found" description="The page you're looking for does not exist." />}
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
