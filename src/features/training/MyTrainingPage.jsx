import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getUserEnrollments, getTrainingProgress, getUserCertificates } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  BookOpen,
  Award,
  ArrowRight,
  CheckCircle,
  Clock,
  Search,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

/**
 * MyTrainingPage — list of dynamically enrolled active and completed courses with progress bars.
 * Strictly uses the SkillPath brand palette.
 */
export default function MyTrainingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [enrollmentsWithProgress, setEnrollmentsWithProgress] = useState([]);
  const [certificateMap, setCertificateMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState('all'); // 'all' | 'in_progress' | 'completed'
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      if (!user?.id) {
        if (active) {
          setEnrollmentsWithProgress([]);
          setCertificateMap({});
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      try {
        const [enrs, certs] = await Promise.all([
          getUserEnrollments(user.id),
          getUserCertificates(user.id),
        ]);

        const withProg = await Promise.all(
          enrs.map(async (enr) => {
            const prog = await getTrainingProgress(enr.id);
            return { ...enr, progress: prog };
          })
        );

        const certByEnr = {};
        certs.forEach((cert) => {
          if (cert.enrollment_id) {
            certByEnr[cert.enrollment_id] = cert.id;
          }
        });

        if (active) {
          setEnrollmentsWithProgress(withProg);
          setCertificateMap(certByEnr);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [user?.id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading your enrolled courses..." />
      </div>
    );
  }

  const hasEnrollments = enrollmentsWithProgress.length > 0;

  const filtered = enrollmentsWithProgress.filter((item) => {
    const title = item.courses?.title || '';
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase());
    const percent = item.progress?.progress_percentage ?? 0;
    const isCompleted = percent >= 100;

    if (!matchesSearch) return false;
    if (filterTab === 'in_progress') return !isCompleted;
    if (filterTab === 'completed') return isCompleted;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
            My Training Programs
          </h1>
          <p className="text-brand-navy/70 text-sm mt-1">
            Access your enrolled courses, resume lesson modules, and monitor progress.
          </p>
        </div>
        <Link to={ROUTES.ASSESSMENT_CATEGORY}>
          <Button variant="secondary" size="sm" icon={<Sparkles size={15} />}>
            New Assessment
          </Button>
        </Link>
      </div>

      {/* Tabs & Search (hidden when user has no enrolled courses) */}
      {hasEnrollments && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 p-1 bg-brand-white border border-brand-navy/15 rounded-lg w-fit">
            <button
              onClick={() => setFilterTab('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                filterTab === 'all'
                  ? 'bg-brand-navy text-brand-white shadow-xs'
                  : 'text-brand-navy/75 hover:text-brand-black'
              }`}
            >
              All Courses ({enrollmentsWithProgress.length})
            </button>
            <button
              onClick={() => setFilterTab('in_progress')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                filterTab === 'in_progress'
                  ? 'bg-brand-navy text-brand-white shadow-xs'
                  : 'text-brand-navy/75 hover:text-brand-black'
              }`}
            >
              In Progress
            </button>
            <button
              onClick={() => setFilterTab('completed')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                filterTab === 'completed'
                  ? 'bg-brand-navy text-brand-white shadow-xs'
                  : 'text-brand-navy/75 hover:text-brand-black'
              }`}
            >
              Completed
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy/45" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search enrolled courses..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-brand-navy/20 bg-brand-white text-brand-black placeholder:text-brand-navy/40 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
            />
          </div>
        </div>
      )}

      {/* Empty State vs Filtered Empty State vs Course Cards Grid */}
      {!hasEnrollments ? (
        <Card className="text-center py-16 px-6 space-y-5 border-brand-navy/15 flex flex-col items-center justify-center">
          <div className="h-16 w-16 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mx-auto">
            <GraduationCap size={34} />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-brand-black">
              No Training Programs Yet
            </h3>
            <p className="text-sm text-brand-navy/70 max-w-md mx-auto leading-relaxed">
              You haven&apos;t enrolled in any training programs yet. Take an assessment or explore recommendations to get started.
            </p>
          </div>
          <Button
            onClick={() => navigate(ROUTES.ASSESSMENT_CATEGORY)}
            iconRight={<ArrowRight size={16} />}
          >
            Take Skill Assessment
          </Button>
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="text-center py-14 p-6 space-y-4 border-brand-navy/15">
          <div className="h-14 w-14 rounded-xl bg-brand-gray text-brand-navy/45 flex items-center justify-center mx-auto">
            <BookOpen size={30} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-brand-black">No matching training programs</h3>
            <p className="text-sm text-brand-navy/70 mt-1 max-w-sm mx-auto">
              No enrolled courses match your current search or filter.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setFilterTab('all');
              setSearchTerm('');
            }}
          >
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const course = item.courses;
            const progress = item.progress;
            const percent = progress?.progress_percentage ?? 0;
            const isCompleted = percent >= 100;
            const isAdvanced = course?.target_level === 'Advanced';
            const isIntermediate = course?.target_level === 'Intermediate';
            const levelBadge = isAdvanced ? 'advanced' : isIntermediate ? 'intermediate' : 'beginner';
            const certificateId = certificateMap[item.id];

            return (
              <Card
                key={item.id}
                hoverable
                className="p-6 flex flex-col justify-between border-brand-navy/15 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant={levelBadge} size="sm" dot>
                      {course?.target_level || 'Training'}
                    </Badge>
                    {isCompleted ? (
                      <span className="flex items-center gap-1 text-xs font-semibold text-brand-navy bg-brand-teal/15 border border-brand-teal/40 px-2.5 py-0.5 rounded-full">
                        <CheckCircle size={13} className="text-brand-teal" /> Completed
                      </span>
                    ) : (
                      <span className="text-xs text-brand-navy font-bold bg-brand-blue/12 px-2.5 py-0.5 rounded-full">
                        {percent}% Completed
                      </span>
                    )}
                  </div>

                  <div>
                    <Link
                      to={`/my-training/${item.id}`}
                      className="block focus:outline-none"
                    >
                      <h3 className="text-lg font-bold text-brand-black group-hover:text-brand-blue transition-colors line-clamp-1">
                        {course?.title || 'Training Program'}
                      </h3>
                    </Link>
                    <p className="text-xs text-brand-navy/70 mt-1 line-clamp-2 leading-relaxed">
                      {course?.description}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center justify-between text-xs text-brand-navy/70 font-medium">
                      <span>Curriculum Progress</span>
                      <span>{percent}%</span>
                    </div>
                    <div className="w-full bg-brand-gray h-2 rounded-full overflow-hidden border border-brand-navy/10">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isCompleted ? 'bg-brand-teal' : 'bg-brand-blue'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-navy/10 mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-brand-navy/55">
                    <Clock size={13} />
                    <span>{course?.duration || '4 Weeks'}</span>
                  </div>

                  {isCompleted ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<BookOpen size={14} />}
                        onClick={() => navigate(`/my-training/${item.id}`)}
                      >
                        Review Materials
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        icon={<Award size={14} />}
                        onClick={() =>
                          navigate(certificateId ? `/certificates/${certificateId}` : ROUTES.MY_CERTIFICATES)
                        }
                      >
                        View Certificate
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      iconRight={<ArrowRight size={15} />}
                      onClick={() => navigate(`/my-training/${item.id}`)}
                    >
                      Continue Training
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
