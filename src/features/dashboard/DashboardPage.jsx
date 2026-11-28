import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import { getUserEnrollments, getUserCertificates } from '../../lib/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import {
  ClipboardCheck,
  BookOpen,
  Award,
  ArrowRight,
  Sparkles,
  PlayCircle,
} from 'lucide-react';

/**
 * DashboardPage — standard responsive student dashboard.
 * Strictly uses the SkillPath brand palette.
 */
export default function DashboardPage() {
  const { profile, user } = useAuth();
  const [stats, setStats] = useState({
    trainings: 0,
    certificates: 0,
  });
  const [recentEnrollment, setRecentEnrollment] = useState(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const [enrs, certs] = await Promise.all([
          getUserEnrollments(user?.id),
          getUserCertificates(user?.id),
        ]);
        setStats({
          trainings: enrs.length,
          certificates: certs.length,
        });
        if (enrs.length > 0) {
          setRecentEnrollment(enrs[0]);
        }
      } catch {
        // fallback
      }
    }
    loadStats();
  }, [user]);

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'Student';

  const quickActions = [
    {
      title: 'Skill Assessment',
      description: 'Evaluate your proficiency through a 10-question quiz and receive automated course recommendations.',
      icon: ClipboardCheck,
      color: 'text-brand-blue bg-brand-blue/12',
      to: ROUTES.ASSESSMENT_CATEGORY,
      badge: 'Step 1',
      badgeVariant: 'primary',
      cta: 'Start Assessment',
    },
    {
      title: 'My Training Programs',
      description: 'Access curriculum lessons, learn modular topics, and track course completion progress.',
      icon: BookOpen,
      color: 'text-brand-teal bg-brand-teal/15',
      to: ROUTES.MY_TRAINING,
      badge: `${stats.trainings} Enrolled`,
      badgeVariant: 'success',
      cta: 'View Courses',
    },
    {
      title: 'Earned Certificates',
      description: 'View, verify, and print your official digital certificates upon fulfilling curriculum criteria.',
      icon: Award,
      color: 'text-brand-navy bg-brand-navy/10',
      to: ROUTES.MY_CERTIFICATES,
      badge: `${stats.certificates} Earned`,
      badgeVariant: 'secondary',
      cta: 'View Certificates',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-navy via-brand-navy to-brand-blue text-brand-white p-6 sm:p-8 lg:p-10 shadow-sm">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-white/15 backdrop-blur-xs text-xs font-semibold tracking-wide text-brand-white border border-brand-white/20">
            <Sparkles size={13} className="text-brand-teal" />
            <span>Rule-Based Learning Recommendation</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Welcome back, {displayName}! 👋
          </h1>

          <p className="text-brand-white/85 text-sm sm:text-base leading-relaxed">
            Evaluate your knowledge through structured skill assessments. Our automated recommendation engine will match you with the ideal training program tailored precisely to your proficiency.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link to={ROUTES.ASSESSMENT_CATEGORY}>
              <Button
                variant="outline"
                size="md"
                className="border-brand-white text-brand-navy hover:bg-brand-gray font-semibold"
                iconRight={<ArrowRight size={16} />}
              >
                Take Skill Assessment
              </Button>
            </Link>
            {stats.trainings > 0 && (
              <Link to={ROUTES.MY_TRAINING}>
                <Button
                  variant="ghost"
                  size="md"
                  className="text-brand-white hover:bg-brand-white/10 hover:text-brand-white border border-brand-white/25"
                  icon={<PlayCircle size={16} />}
                >
                  Resume Training
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Decorative backdrop shapes */}
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-brand-teal/20 blur-2xl pointer-events-none" />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card className="flex items-center gap-4 p-5 sm:p-6 border-brand-navy/15">
          <div className="p-3 rounded-xl bg-brand-blue/12 text-brand-blue shrink-0">
            <ClipboardCheck size={24} />
          </div>
          <div className="min-w-0">
            <p className="text-2xl sm:text-3xl font-extrabold text-brand-black">3</p>
            <p className="text-xs sm:text-sm text-brand-navy/70 font-medium">Skill Tracks Available</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 p-5 sm:p-6 border-brand-navy/15">
          <div className="p-3 rounded-xl bg-brand-teal/15 text-brand-teal shrink-0">
            <BookOpen size={24} />
          </div>
          <div className="min-w-0">
            <p className="text-2xl sm:text-3xl font-extrabold text-brand-black">{stats.trainings}</p>
            <p className="text-xs sm:text-sm text-brand-navy/70 font-medium">Enrolled Courses</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 p-5 sm:p-6 border-brand-navy/15">
          <div className="p-3 rounded-xl bg-brand-navy/10 text-brand-navy shrink-0">
            <Award size={24} />
          </div>
          <div className="min-w-0">
            <p className="text-2xl sm:text-3xl font-extrabold text-brand-black">{stats.certificates}</p>
            <p className="text-xs sm:text-sm text-brand-navy/70 font-medium">Certificates Earned</p>
          </div>
        </Card>
      </div>

      {/* Active Course Resume Banner (If enrolled) */}
      {recentEnrollment && (
        <Card className="p-5 sm:p-6 border-brand-blue/30 bg-brand-blue/8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" dot size="sm">Active Course</Badge>
                <span className="text-xs text-brand-navy/65">Currently enrolled</span>
              </div>
              <h3 className="text-lg font-bold text-brand-black">
                {recentEnrollment.courses?.title || 'Course Training'}
              </h3>
              <p className="text-xs sm:text-sm text-brand-navy/75 line-clamp-1">
                {recentEnrollment.courses?.description}
              </p>
            </div>
            <Link to={`/my-training/${recentEnrollment.id}`} className="shrink-0">
              <Button size="md" icon={<PlayCircle size={16} />}>
                Continue Learning
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Learning Workflow (3 Steps) */}
      <div className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-brand-black">
          Recommended Learning Steps
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Card
                key={action.title}
                hoverable
                className="p-6 flex flex-col justify-between border-brand-navy/15 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl ${action.color}`}>
                      <Icon size={22} />
                    </div>
                    <Badge variant={action.badgeVariant} size="sm">{action.badge}</Badge>
                  </div>
                  <h3 className="text-base font-bold text-brand-black group-hover:text-brand-blue transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-navy/75 leading-relaxed">
                    {action.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-brand-navy/10">
                  <Link to={action.to} className="block">
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      iconRight={<ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />}
                    >
                      {action.cta}
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
