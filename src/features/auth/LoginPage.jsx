import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES, APP_NAME, ROLES } from '../../utils/constants';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';
import { GraduationCap, Mail, Lock, CheckCircle2, ShieldCheck, UserCheck, Sparkles, ArrowRight } from 'lucide-react';

/**
 * LoginPage — standard clean authentication screen.
 * Strictly uses the SkillPath brand palette.
 */
export default function LoginPage() {
  const { login, loginAsDemo, supabaseConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || ROUTES.DASHBOARD;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    setLoading(true);
    try {
      const loggedUser = await login(email, password);
      const userRole = String(loggedUser?.role || '').trim().toLowerCase();
      if (userRole === ROLES.ADMIN) {
        navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
      } else {
        navigate(from === ROUTES.LOGIN || from === ROUTES.ADMIN_DASHBOARD ? ROUTES.DASHBOARD : from, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role) => {
    const demo = loginAsDemo(role);
    if (demo.role === ROLES.ADMIN) {
      navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
    } else {
      navigate(ROUTES.DASHBOARD, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-brand-gray flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md animate-slide-up space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-brand-navy mb-1">
            <div className="h-12 w-12 rounded-xl bg-brand-navy text-brand-white flex items-center justify-center shadow-sm">
              <GraduationCap size={28} strokeWidth={2.4} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
            Sign in to {APP_NAME}
          </h1>
          <p className="text-brand-navy/70 text-sm max-w-sm mx-auto">
            Evaluate your skills, receive rule-based recommendations, and enroll in certified courses.
          </p>
        </div>

        {/* Supabase status pill */}
        {supabaseConfigured && (
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-brand-navy bg-brand-teal/15 border border-brand-teal/40 py-1 px-3 rounded-full mx-auto w-fit">
            <CheckCircle2 size={13} className="text-brand-teal shrink-0" />
            <span>Supabase Cloud Connected</span>
          </div>
        )}

        {/* Main Card */}
        <Card className="p-6 sm:p-8 shadow-md border-brand-navy/15">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. user1@example.com"
              icon={<Mail size={16} />}
              autoComplete="email"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              icon={<Lock size={16} />}
              autoComplete="current-password"
              required
            />

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-xs sm:text-sm text-red-600 font-medium animate-fade-in flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
              SIGN IN
            </Button>
          </form>

          {/* Quick Demo Logins Section */}
          <div className="mt-6 pt-5 border-t border-brand-navy/15">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-navy/50 uppercase tracking-wider mb-3">
              <Sparkles size={13} className="text-brand-blue" />
              <span>One-Click Demo Accounts</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleDemoLogin(ROLES.USER)}
                className="group flex items-center justify-between p-3 rounded-xl border border-brand-navy/15 hover:border-brand-blue bg-brand-gray hover:bg-brand-blue/8 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 rounded-lg bg-brand-blue/15 text-brand-blue flex items-center justify-center shrink-0">
                    <UserCheck size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-brand-black group-hover:text-brand-blue truncate">
                      Student Demo
                    </p>
                    <p className="text-[11px] text-brand-navy/65 truncate">Learner portal</p>
                  </div>
                </div>
                <ArrowRight size={14} className="text-brand-navy/40 group-hover:text-brand-blue transition-transform shrink-0 ml-1" />
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin(ROLES.ADMIN)}
                className="group flex items-center justify-between p-3 rounded-xl border border-brand-navy/25 hover:border-brand-navy bg-brand-navy/5 hover:bg-brand-navy/10 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 rounded-lg bg-brand-navy text-brand-white flex items-center justify-center shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-brand-navy group-hover:text-brand-black truncate">
                      Admin Demo
                    </p>
                    <p className="text-[11px] text-brand-navy/70 truncate">Management</p>
                  </div>
                </div>
                <ArrowRight size={14} className="text-brand-navy/50 group-hover:text-brand-navy transition-transform shrink-0 ml-1" />
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-xs sm:text-sm text-brand-navy/70">
            Don&apos;t have an account yet?{' '}
            <Link
              to={ROUTES.REGISTER}
              className="text-brand-blue font-semibold hover:text-brand-navy hover:underline"
            >
              Create Account
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
