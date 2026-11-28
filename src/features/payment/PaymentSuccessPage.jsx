import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEnrollmentById } from '../../lib/api';
import { formatCurrency } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { CheckCircle2, ArrowRight, Printer } from 'lucide-react';

/**
 * PaymentSuccessPage — Step 3: Confirmation and receipt invoice.
 * Strictly uses the SkillPath brand palette.
 */
export default function PaymentSuccessPage() {
  const { enrollmentId } = useParams();
  const navigate = useNavigate();

  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const enr = await getEnrollmentById(enrollmentId);
        setEnrollment(enr);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [enrollmentId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Generating invoice and enrollment confirmation..." />
      </div>
    );
  }

  if (!enrollment) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <h2 className="text-xl font-bold text-brand-black">Enrollment Not Found</h2>
        <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
      </Card>
    );
  }

  const course = enrollment.courses;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
      <Card className="p-6 sm:p-10 text-center space-y-6 shadow-md border-brand-navy/15">
        {/* Success Icon */}
        <div className="h-16 w-16 bg-brand-teal/15 text-brand-teal rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 size={36} />
        </div>

        <div>
          <span className="text-xs font-bold text-brand-teal uppercase tracking-widest block">
            Enrollment Confirmed
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black mt-1 tracking-tight">
            Payment Successful!
          </h1>
          <p className="text-brand-navy/70 text-sm mt-1 max-w-md mx-auto">
            Your course access is now active. A simulated academic invoice has been registered.
          </p>
        </div>

        {/* Invoice Summary Box */}
        <div className="p-5 sm:p-6 bg-brand-gray rounded-xl border border-brand-navy/15 text-left space-y-3.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between border-b border-brand-navy/15 pb-3">
            <span className="text-brand-navy/65">Invoice Number:</span>
            <span className="font-mono font-bold text-brand-black">
              {enrollment.invoice_number || `INV-${enrollment.id.substring(0, 8).toUpperCase()}`}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-brand-navy/65">Training Program:</span>
            <span className="font-bold text-brand-black text-right">
              {course?.title || 'Training Course'}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-brand-navy/65">Target Level:</span>
            <span className="font-medium text-brand-navy">
              {course?.target_level || 'All Levels'}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-brand-navy/65">Payment Date:</span>
            <span className="text-brand-navy">
              {new Date(enrollment.payment_date || '2026-08-20').toLocaleDateString('en-MY', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-brand-navy/65">Payment Method:</span>
            <span className="text-brand-navy">Simulated Card (•••• 4242)</span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-brand-navy/15">
            <span className="font-bold text-brand-black">Amount Paid:</span>
            <span className="text-xl sm:text-2xl font-black text-brand-blue">
              {formatCurrency(enrollment.amount_paid || course?.price || 350)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => window.print()}
            icon={<Printer size={16} />}
            className="w-full sm:w-auto"
          >
            Print Receipt
          </Button>
          <Button
            size="lg"
            onClick={() => navigate('/my-training')}
            iconRight={<ArrowRight size={18} />}
            className="w-full sm:w-auto"
          >
            START TRAINING
          </Button>
        </div>
      </Card>
    </div>
  );
}
