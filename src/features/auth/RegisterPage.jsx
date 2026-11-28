import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES, APP_NAME } from '../../utils/constants';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';
import { GraduationCap, User, Mail, Lock, CheckCircle2, ArrowRight } from 'lucide-react';

/**
 * RegisterPage — standard registration form.
 * Strictly uses the SkillPath brand palette.
 */
export default function RegisterPage() {
  const { register, supabaseConfigured } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successNotice, setSuccessNotice] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!email.trim()) newErrors.email = 'Email address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = 'Please enter a valid email address';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccessNotice('');
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await register(fullName.trim(), email.trim(), password);
      if (res?.needsConfirmation) {
        setSuccessNotice('Account created! Please check your email inbox to confirm your registration, then sign in.');
      } else {
        setSuccessNotice('Account created successfully! Please sign in with your new credentials.');
      }
    } catch (err) {
      setServerError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-gray flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md animate-slide-up space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-brand-navy mb-1">
            <div className="h-12 w-12 rounded-xl bg-brand-navy text-brand-white flex items-center justify-center shadow-sm">
              <GraduationCap size={28} strokeWidth={2.4} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
            Create your account
          </h1>
          <p className="text-brand-navy/70 text-sm max-w-sm mx-auto">
            Join {APP_NAME} to assess your skill proficiency and receive rule-based course recommendations.
          </p>
        </div>

        {supabaseConfigured && (
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-brand-navy bg-brand-teal/15 border border-brand-teal/40 py-1 px-3 rounded-full mx-auto w-fit">
            <CheckCircle2 size={13} className="text-brand-teal shrink-0" />
            <span>Connected to Supabase</span>
          </div>
        )}

        {/* Card */}
        <Card className="p-6 sm:p-8 shadow-md border-brand-navy/15">
          {successNotice ? (
            <div className="text-center py-6 space-y-4">
              <div className="h-14 w-14 bg-brand-teal/15 text-brand-teal rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="text-xl font-bold text-brand-black">Registration Successful!</h2>
              <p className="text-sm text-brand-navy/75 max-w-xs mx-auto leading-relaxed">
                {successNotice}
              </p>
              <Link to={ROUTES.LOGIN} className="block pt-2">
                <Button size="md" fullWidth icon={<ArrowRight size={16} />}>
                  Proceed to Login
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Alex Johnson"
                icon={<User size={16} />}
                error={errors.fullName}
                autoComplete="name"
                required
              />

              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex@example.com"
                icon={<Mail size={16} />}
                error={errors.email}
                autoComplete="email"
                required
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password (min. 6 characters)"
                icon={<Lock size={16} />}
                error={errors.password}
                autoComplete="new-password"
                required
              />

              <Input
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                icon={<Lock size={16} />}
                error={errors.confirmPassword}
                autoComplete="new-password"
                required
              />

              {serverError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-xs sm:text-sm text-red-600 font-medium animate-fade-in flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
                CREATE ACCOUNT
              </Button>
            </form>
          )}

          {!successNotice && (
            <div className="mt-6 text-center text-xs sm:text-sm text-brand-navy/70">
              Already have an account?{' '}
              <Link
                to={ROUTES.LOGIN}
                className="text-brand-blue font-semibold hover:text-brand-navy hover:underline"
              >
                Sign In
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
