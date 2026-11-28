import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getResultById, getRecommendedCourses } from '../../lib/api';
import { formatCurrency } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  Sparkles,
  Clock,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  ArrowLeft,
} from 'lucide-react';

/**
 * RecommendationsPage — rule-based recommendation results.
 * Strictly uses the SkillPath brand palette.
 */
export default function RecommendationsPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await getResultById(attemptId);
        setResult(res);
        if (res) {
          const recommended = await getRecommendedCourses(res.category_id, res.skill_level);
          setCourses(recommended);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [attemptId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Matching courses using rule-based recommendation..." />
      </div>
    );
  }

  if (!result) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <h2 className="text-xl font-bold text-brand-black">No Assessment Found</h2>
        <p className="text-brand-navy/70 text-sm">
          Please complete an assessment first to view personalized training recommendations.
        </p>
        <Button onClick={() => navigate('/assessment/category')}>
          Take an Assessment
        </Button>
      </Card>
    );
  }

  const primaryMatch = courses[0];
  const isAdvanced = result.skill_level === 'Advanced';
  const isIntermediate = result.skill_level === 'Intermediate';
  const badgeVariant = isAdvanced ? 'advanced' : isIntermediate ? 'intermediate' : 'beginner';

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fade-in">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(`/assessment/result/${attemptId}`)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy/70 hover:text-brand-black transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to Assessment Result
        </button>
      </div>

      {/* Result Rule Summary Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-brand-navy via-brand-navy to-brand-blue rounded-2xl p-6 sm:p-8 text-brand-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-white/15 text-xs font-bold tracking-wide backdrop-blur-xs">
            <Sparkles size={13} className="text-brand-teal" />
            <span>Rule-Based Match</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Personalized Training Match
          </h1>
          <p className="text-brand-white/85 text-sm leading-relaxed">
            With your score of <strong className="text-brand-white underline">{result.score}%</strong> (
            {result.skill_level} Level), our rule-based system has matched you with the designated program below:
          </p>
        </div>

        <div className="bg-brand-white/10 backdrop-blur-xs border border-brand-white/20 p-4 rounded-xl text-center min-w-[140px] shrink-0 z-10">
          <span className="text-xs uppercase font-bold text-brand-white/80 block">Evaluated Level</span>
          <span className="text-2xl font-black text-brand-white">{result.skill_level}</span>
          <span className="text-xs text-brand-teal font-semibold block mt-0.5">{result.score}% Score</span>
        </div>

        <div className="absolute -right-8 -bottom-8 w-48 h-48 rounded-full bg-brand-teal/20 blur-2xl pointer-events-none" />
      </div>

      {/* Featured Primary Recommendation */}
      {primaryMatch && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-brand-black flex items-center gap-2">
              <CheckCircle2 size={20} className="text-brand-teal" />
              <span>Recommended Program Details</span>
            </h2>
            <Badge variant="success" size="sm">Automated Match</Badge>
          </div>

          <Card className="p-6 sm:p-8 border-2 border-brand-blue shadow-sm relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-3.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={badgeVariant} dot>{primaryMatch.target_level}</Badge>
                  <span className="text-xs text-brand-navy/35">•</span>
                  <span className="flex items-center gap-1.5 text-xs text-brand-navy/75 font-medium">
                    <Clock size={14} className="text-brand-navy/45" />
                    {primaryMatch.duration}
                  </span>
                  <span className="text-xs text-brand-navy/35">•</span>
                  <span className="flex items-center gap-1.5 text-xs text-brand-navy/75 font-medium">
                    <BookOpen size={14} className="text-brand-navy/45" />
                    Official Certificate
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-black">
                    {primaryMatch.title}
                  </h3>
                  <p className="text-sm text-brand-navy/75 mt-2 leading-relaxed">
                    {primaryMatch.description}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-brand-gray border border-brand-navy/15 text-xs text-brand-navy/75 space-y-1">
                  <span className="font-bold text-brand-black block">Syllabus Overview:</span>
                  <p>Comprehensive curriculum lessons, practical exercises, and automatic certificate generation upon completion.</p>
                </div>
              </div>

              {/* Pricing & CTA */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between lg:justify-center gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-brand-navy/15 shrink-0">
                <div className="lg:text-right">
                  <span className="text-xs uppercase tracking-wider text-brand-navy/65 font-bold block">
                    Tuition Fee
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-brand-blue">
                    {formatCurrency(primaryMatch.price)}
                  </div>
                  <span className="text-xs text-brand-navy/65">Includes lifetime access & credential</span>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 w-full sm:w-auto">
                  <Button
                    size="lg"
                    onClick={() => navigate(`/enrollment/${primaryMatch.id}`)}
                    iconRight={<ArrowRight size={17} />}
                    className="w-full sm:w-auto"
                  >
                    ENROLL NOW
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => navigate(`/courses/${primaryMatch.id}`)}
                    className="w-full sm:w-auto"
                  >
                    View Full Details
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Alternative Courses in this track */}
      {courses.length > 1 && (
        <div className="space-y-4 pt-2">
          <h3 className="text-base font-bold text-brand-black flex items-center gap-2">
            <Layers size={18} className="text-brand-blue" />
            <span>Other Courses in this Category</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.slice(1).map((c) => (
              <Card
                key={c.id}
                hoverable
                className="p-5 flex flex-col justify-between border-brand-navy/15"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" size="sm">{c.target_level}</Badge>
                    <span className="text-xs text-brand-navy/65 font-medium">{c.duration}</span>
                  </div>

                  <div>
                    <h4 className="font-bold text-brand-black text-base">{c.title}</h4>
                    <p className="text-xs text-brand-navy/70 mt-1 line-clamp-2 leading-relaxed">
                      {c.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-brand-navy/10 flex items-center justify-between">
                  <span className="font-black text-brand-black text-base">
                    {formatCurrency(c.price)}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/courses/${c.id}`)}
                  >
                    Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
