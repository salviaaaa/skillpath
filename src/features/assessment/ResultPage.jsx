import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getResultById, getCategories } from '../../lib/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  Award,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
} from 'lucide-react';

/**
 * ResultPage — displays score percentage, evaluated level, and recommendations trigger.
 * Strictly uses the SkillPath brand palette.
 */
export default function ResultPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [resData, catList] = await Promise.all([
          getResultById(attemptId),
          getCategories(),
        ]);
        setResult(resData);
        setCategories(catList);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [attemptId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Calculating your skill assessment results..." />
      </div>
    );
  }

  if (!result) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <h2 className="text-xl font-bold text-brand-black">Result Not Found</h2>
        <p className="text-brand-navy/70 text-sm">
          We could not locate this assessment attempt.
        </p>
        <Button onClick={() => navigate('/assessment/category')}>
          Take an Assessment
        </Button>
      </Card>
    );
  }

  const categoryName =
    result.categories?.name ||
    categories.find((c) => c.id === result.category_id)?.name ||
    'Web Development';

  const isAdvanced = result.skill_level === 'Advanced';
  const isIntermediate = result.skill_level === 'Intermediate';
  const levelVariant = isAdvanced ? 'advanced' : isIntermediate ? 'intermediate' : 'beginner';
  const incorrectCount = (result.total_questions || 10) - (result.correct_answers || 0);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
      {/* Result Card */}
      <Card className="p-6 sm:p-10 text-center space-y-6 shadow-md border-brand-navy/15 relative overflow-hidden">
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-navy via-brand-blue to-brand-teal" />

        {/* Award Icon & Category */}
        <div className="space-y-2">
          <div className="h-16 w-16 rounded-2xl bg-brand-blue/12 text-brand-blue flex items-center justify-center mx-auto shadow-inner">
            <Award size={36} />
          </div>
          <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block">
            {categoryName} Assessment
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
            Assessment Completed!
          </h1>
          <p className="text-xs sm:text-sm text-brand-navy/70 max-w-md mx-auto">
            Your results have been processed by our automated rule-based evaluation engine.
          </p>
        </div>

        {/* Big Score Box */}
        <div className="py-8 px-6 bg-brand-gray rounded-2xl border border-brand-navy/15 max-w-xs mx-auto space-y-3">
          <div className="text-5xl sm:text-6xl font-black text-brand-blue tracking-tight">
            {result.score}%
          </div>
          <div className="flex items-center justify-center">
            <Badge variant={levelVariant} size="lg" dot>
              {result.skill_level} Level
            </Badge>
          </div>
          <p className="text-xs text-brand-navy/70 font-medium">
            Threshold: {isAdvanced ? '76–100%' : isIntermediate ? '41–75%' : '0–40%'} Score Range
          </p>
        </div>

        {/* Score Breakdown Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-md mx-auto text-left">
          <div className="p-3.5 rounded-xl bg-brand-gray border border-brand-navy/15">
            <span className="text-[11px] text-brand-navy/65 uppercase font-bold block">Correct</span>
            <span className="text-lg font-bold text-brand-teal flex items-center gap-1.5 mt-0.5">
              <CheckCircle2 size={16} />
              {result.correct_answers} / {result.total_questions}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-brand-gray border border-brand-navy/15">
            <span className="text-[11px] text-brand-navy/65 uppercase font-bold block">Incorrect</span>
            <span className="text-lg font-bold text-brand-black flex items-center gap-1.5 mt-0.5">
              <XCircle size={16} className="text-brand-navy" />
              {incorrectCount}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-brand-gray border border-brand-navy/15 col-span-2 sm:col-span-1">
            <span className="text-[11px] text-brand-navy/65 uppercase font-bold block">Evaluation</span>
            <span className="text-lg font-bold text-brand-blue flex items-center gap-1 mt-0.5">
              <Sparkles size={16} />
              Rule Match
            </span>
          </div>
        </div>

        {/* Level Explanation */}
        <div className="p-4 rounded-xl bg-brand-blue/10 border border-brand-blue/30 text-xs sm:text-sm text-brand-navy max-w-md mx-auto leading-relaxed">
          {result.skill_level === 'Beginner' && (
            <span>
              <strong>Beginner Track:</strong> You have an introductory understanding. We recommend our foundational curriculum to build strong core competencies.
            </span>
          )}
          {result.skill_level === 'Intermediate' && (
            <span>
              <strong>Intermediate Track:</strong> You demonstrate solid working proficiency. We recommend our hands-on course to expand your real-world development abilities.
            </span>
          )}
          {result.skill_level === 'Advanced' && (
            <span>
              <strong>Advanced Track:</strong> Outstanding performance! You demonstrated comprehensive mastery. We recommend our advanced, specialized masterclass program.
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="outline"
            icon={<RotateCcw size={16} />}
            onClick={() => navigate('/assessment/category')}
            className="w-full sm:w-auto"
          >
            Retake Assessment
          </Button>
          <Button
            size="lg"
            iconRight={<ArrowRight size={18} />}
            onClick={() => navigate(`/recommendations/${attemptId}`)}
            className="w-full sm:w-auto"
          >
            VIEW RECOMMENDATIONS
          </Button>
        </div>
      </Card>
    </div>
  );
}
