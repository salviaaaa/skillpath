import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, createEnrollment } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { ArrowRight, ShoppingBag, ShieldCheck, User, ArrowLeft } from 'lucide-react';

/**
 * EnrollmentSummaryPage — Step 1: Review Enrollment.
 * Strictly uses the SkillPath brand palette.
 */
export default function EnrollmentSummaryPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const c = await getCourseById(courseId);
        setCourse(c);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [courseId]);

  const handleProceed = async () => {
    setSubmitting(true);
    try {
      const enr = await createEnrollment(user?.id || 'demo-user', course.id, course.price);
      navigate(`/payment/${enr.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Preparing enrollment review..." />
      </div>
    );
  }

  if (!course) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <h2 className="text-xl font-bold text-brand-black">Course Not Found</h2>
        <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
      </Card>
    );
  }

  const studentName = profile?.full_name || user?.email?.split('@')[0] || 'Demo Student';
  const studentEmail = profile?.email || user?.email || 'student@example.com';

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy/70 hover:text-brand-black transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} /> Back
        </button>
      </div>

      {/* 3-Step Wizard Indicator */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
          <span className="text-brand-blue flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-brand-blue text-brand-white text-[10px] flex items-center justify-center">1</span>
            Review Enrollment
          </span>
          <span className="text-brand-navy/45 flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-brand-navy/15 text-brand-navy text-[10px] flex items-center justify-center">2</span>
            Payment Simulation
          </span>
          <span className="text-brand-navy/45 flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-brand-navy/15 text-brand-navy text-[10px] flex items-center justify-center">3</span>
            Confirmation
          </span>
        </div>
        <div className="w-full bg-brand-navy/15 h-2 rounded-full overflow-hidden">
          <div className="bg-brand-blue h-full w-1/3 rounded-full transition-all duration-300" />
        </div>
      </div>

      {/* Main Review Card */}
      <Card className="p-6 sm:p-8 space-y-6 shadow-sm border-brand-navy/15">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-brand-blue/12 text-brand-blue rounded-xl shrink-0">
            <ShoppingBag size={24} />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-brand-black">Review Your Enrollment</h1>
            <p className="text-xs text-brand-navy/65">Step 1 of 3: Confirm student details and course fees.</p>
          </div>
        </div>

        {/* Itemized Order Table */}
        <div className="border border-brand-navy/15 rounded-xl overflow-hidden divide-y divide-brand-navy/10 text-xs sm:text-sm">
          {/* Header */}
          <div className="p-3.5 sm:p-4 bg-brand-gray flex justify-between font-bold text-brand-navy text-xs uppercase tracking-wider">
            <span>Program & Student</span>
            <span>Tuition Fee</span>
          </div>

          {/* Program item */}
          <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-1">
              <div className="font-bold text-brand-black text-sm sm:text-base">
                {course.title}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-brand-navy/70">
                <Badge variant="primary" size="sm">{course.target_level}</Badge>
                <span>•</span>
                <span>Duration: {course.duration}</span>
                <span>•</span>
                <span>Self-paced online</span>
              </div>
            </div>
            <div className="text-base sm:text-lg font-bold text-brand-black sm:text-right shrink-0">
              {formatCurrency(course.price)}
            </div>
          </div>

          {/* Student Profile Info */}
          <div className="p-4 bg-brand-gray/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-brand-navy/75">
            <span className="font-medium text-brand-navy/65 flex items-center gap-1.5">
              <User size={14} className="text-brand-navy/45" /> Enrolling Student:
            </span>
            <span className="font-bold text-brand-black">
              {studentName} ({studentEmail})
            </span>
          </div>

          {/* Total Row */}
          <div className="p-4 sm:p-5 flex justify-between items-center bg-brand-blue/8">
            <div>
              <span className="font-bold text-brand-black text-sm sm:text-base block">Total Payable:</span>
              <span className="text-[11px] text-brand-navy/65">Academic simulation currency</span>
            </div>
            <span className="text-2xl sm:text-3xl font-black text-brand-blue">
              {formatCurrency(course.price)}
            </span>
          </div>
        </div>

        {/* Safety Note */}
        <div className="flex items-start gap-2.5 text-xs text-brand-navy bg-brand-teal/15 p-3.5 rounded-xl border border-brand-teal/40">
          <ShieldCheck size={18} className="text-brand-teal shrink-0 mt-0.5" />
          <span>
            <strong>Simulated Academic Checkout:</strong> No actual charges or transactions will occur. You can safely test the complete enrollment flow.
          </span>
        </div>

        {/* CTA */}
        <div className="pt-2 flex flex-col sm:flex-row justify-end gap-3">
          <Button
            size="lg"
            onClick={handleProceed}
            loading={submitting}
            iconRight={<ArrowRight size={18} />}
            className="w-full sm:w-auto"
          >
            PROCEED TO PAYMENT
          </Button>
        </div>
      </Card>
    </div>
  );
}
