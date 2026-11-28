import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEnrollmentById, processDummyPayment } from '../../lib/api';
import { formatCurrency } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  CreditCard,
  Lock,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

/**
 * DummyPaymentPage — Step 2: Payment Simulation.
 * Strictly uses the SkillPath brand palette.
 */
export default function DummyPaymentPage() {
  const { enrollmentId } = useParams();
  const navigate = useNavigate();

  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Card form state
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('888');
  const [cardName, setCardName] = useState('Demo Student');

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

  const handleConfirm = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await processDummyPayment(enrollmentId);
      navigate(`/payment/success/${enrollmentId}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAutofill = () => {
    setCardNumber('4000 1234 5678 9010');
    setExpiry('10/29');
    setCvv('777');
    setCardName('Test Student (Academic)');
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Connecting to payment simulation..." />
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
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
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
          <span className="text-brand-navy/65 flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-brand-teal text-brand-black text-[10px] font-bold flex items-center justify-center">✓</span>
            Review Enrollment
          </span>
          <span className="text-brand-blue flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-brand-blue text-brand-white text-[10px] flex items-center justify-center">2</span>
            Payment Simulation
          </span>
          <span className="text-brand-navy/45 flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-full bg-brand-navy/15 text-brand-navy text-[10px] flex items-center justify-center">3</span>
            Confirmation
          </span>
        </div>
        <div className="w-full bg-brand-navy/15 h-2 rounded-full overflow-hidden">
          <div className="bg-brand-blue h-full w-2/3 rounded-full transition-all duration-300" />
        </div>
      </div>

      {/* Academic Safety Banner */}
      <div className="bg-brand-blue/10 border border-brand-blue/30 rounded-xl p-4 flex items-start gap-3 text-brand-navy text-xs sm:text-sm">
        <AlertTriangle size={18} className="text-brand-blue shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold block mb-0.5 text-brand-black">Academic Payment Simulation</strong>
          <span>This is an educational prototype. No actual banking or charge takes place. Pre-filled test credentials can be used directly.</span>
        </div>
      </div>

      {/* Main Grid: Form (2 cols) + Order Summary (1 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Card Preview & Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Virtual Credit Card Mockup */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-tr from-brand-black via-brand-navy to-brand-blue text-brand-white p-6 sm:p-7 shadow-lg border border-brand-navy max-w-md mx-auto sm:max-w-none">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs uppercase font-mono tracking-widest text-brand-white/75">
                SkillPath Simulated Card
              </span>
              <CreditCard size={24} className="text-brand-teal" />
            </div>

            <div className="space-y-4">
              <div className="font-mono text-xl sm:text-2xl tracking-widest font-semibold text-brand-white">
                {cardNumber || '•••• •••• •••• ••••'}
              </div>

              <div className="flex items-center justify-between text-xs font-mono uppercase text-brand-white/75 pt-2">
                <div>
                  <span className="text-[9px] text-brand-white/60 block">Cardholder</span>
                  <span className="font-bold text-brand-white truncate max-w-[180px] block">
                    {cardName || 'STUDENT NAME'}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-brand-white/60 block">Expires</span>
                  <span className="font-bold text-brand-white">{expiry || 'MM/YY'}</span>
                </div>
                <div>
                  <span className="text-[9px] text-brand-white/60 block">CVV</span>
                  <span className="font-bold text-brand-white">•••</span>
                </div>
              </div>
            </div>

            <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-brand-teal/20 blur-xl pointer-events-none" />
          </div>

          {/* Form */}
          <Card className="p-6 sm:p-8 space-y-5 border-brand-navy/15">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-brand-black flex items-center gap-2">
                <Lock size={16} className="text-brand-blue" />
                <span>Card Information (Simulation)</span>
              </h2>
              <button
                type="button"
                onClick={handleAutofill}
                className="text-xs font-semibold text-brand-blue hover:text-brand-navy hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Sparkles size={13} />
                <span>Auto-fill Demo Card</span>
              </button>
            </div>

            <form onSubmit={handleConfirm} className="space-y-4">
              <Input
                label="Cardholder Name"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="Full Name on card"
                required
              />

              <Input
                label="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="4242 4242 4242 4242"
                icon={<CreditCard size={16} />}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Expiration (MM/YY)"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="12/28"
                  required
                />
                <Input
                  label="CVV / CVC"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  placeholder="123"
                  type="password"
                  required
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  loading={submitting}
                  iconRight={<ArrowRight size={18} />}
                >
                  CONFIRM & PAY {formatCurrency(course?.price || 350)}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Right: Order Summary */}
        <div className="space-y-4">
          <Card className="p-6 space-y-4 border-brand-navy/15">
            <h3 className="font-bold text-brand-black text-sm uppercase tracking-wider">
              Order Summary
            </h3>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="space-y-1 pb-3 border-b border-brand-navy/10">
                <span className="font-bold text-brand-black block">{course?.title}</span>
                <span className="text-brand-navy/65 text-xs block">
                  Level: {course?.target_level} • Duration: {course?.duration}
                </span>
              </div>

              <div className="flex justify-between text-brand-navy/75">
                <span>Tuition Subtotal:</span>
                <span className="font-semibold text-brand-black">{formatCurrency(course?.price || 350)}</span>
              </div>

              <div className="flex justify-between text-brand-navy/75">
                <span>Certification Fee:</span>
                <span className="font-semibold text-brand-teal">Included</span>
              </div>

              <div className="pt-3 border-t border-brand-navy/15 flex justify-between items-center text-sm font-bold text-brand-black">
                <span>Total Due:</span>
                <span className="text-xl font-black text-brand-blue">
                  {formatCurrency(course?.price || 350)}
                </span>
              </div>
            </div>

            <div className="p-3 bg-brand-gray rounded-xl border border-brand-navy/15 text-xs text-brand-navy/70 flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand-teal shrink-0" />
              <span>Simulated encrypted checkout environment</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
