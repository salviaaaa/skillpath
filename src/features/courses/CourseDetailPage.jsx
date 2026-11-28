import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, getCourseLessons } from '../../lib/api';
import { formatCurrency } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  Clock,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Award,
} from 'lucide-react';

/**
 * CourseDetailPage — training program syllabus and details.
 * Strictly uses the SkillPath brand palette.
 */
export default function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [cData, lData] = await Promise.all([
          getCourseById(courseId),
          getCourseLessons(courseId),
        ]);
        setCourse(cData);
        setLessons(lData);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [courseId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading course curriculum & details..." />
      </div>
    );
  }

  if (!course) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <h2 className="text-xl font-bold text-brand-black">Course Not Found</h2>
        <p className="text-brand-navy/70 text-sm">The requested training program could not be located.</p>
        <Button onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </Card>
    );
  }

  const isAdvanced = course.target_level === 'Advanced';
  const isIntermediate = course.target_level === 'Intermediate';
  const badgeVariant = isAdvanced ? 'advanced' : isIntermediate ? 'intermediate' : 'beginner';

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-16 lg:pb-0">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy/70 hover:text-brand-black transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} /> Back
        </button>
      </div>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 cols: Overview & Syllabus */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 sm:p-8 space-y-5 border-brand-navy/15">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={badgeVariant} dot>{course.target_level}</Badge>
              <span className="text-xs text-brand-navy/35">•</span>
              <span className="flex items-center gap-1.5 text-xs text-brand-navy/75 font-medium">
                <Clock size={14} className="text-brand-navy/45" />
                {course.duration}
              </span>
              <span className="text-xs text-brand-navy/35">•</span>
              <span className="flex items-center gap-1.5 text-xs text-brand-navy/75 font-medium">
                <BookOpen size={14} className="text-brand-navy/45" />
                {lessons.length} Modules
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
                {course.title}
              </h1>
              <p className="text-brand-navy/75 text-sm mt-3 leading-relaxed">
                {course.description}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-gray border border-brand-navy/15 text-xs text-brand-navy/75 space-y-2">
              <span className="font-bold text-brand-black block">Learning Outcomes:</span>
              <ul className="space-y-1.5 list-disc pl-4 text-brand-navy">
                <li>Master key theoretical foundations and practical skills.</li>
                <li>Self-paced modular curriculum with progressive checkpoint tracking.</li>
                <li>Earn an official Certificate of Completion upon 100% completion.</li>
              </ul>
            </div>
          </Card>

          {/* Curriculum Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-brand-black flex items-center gap-2">
                <BookOpen size={20} className="text-brand-blue" />
                <span>Curriculum Modules ({lessons.length})</span>
              </h2>
              <span className="text-xs text-brand-navy/65 font-medium">Self-Paced Online</span>
            </div>

            <div className="space-y-3">
              {lessons.map((lesson, idx) => (
                <Card
                  key={lesson.id}
                  className="p-4 sm:p-5 flex items-start gap-3.5 border-brand-navy/15 hover:border-brand-blue/40 transition-colors"
                >
                  <div className="h-8 w-8 rounded-lg bg-brand-blue/12 text-brand-blue font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="font-bold text-brand-black text-sm sm:text-base">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-brand-navy/75 leading-relaxed">
                      {lesson.content}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 col: Sticky Program Overview Card */}
        <div className="lg:sticky lg:top-24 space-y-4">
          <Card className="p-6 space-y-5 border-brand-navy/15 shadow-sm">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-navy/65 block">
                Tuition Fee
              </span>
              <div className="text-3xl font-black text-brand-blue mt-1">
                {formatCurrency(course.price)}
              </div>
              <span className="text-xs text-brand-navy/65 block mt-0.5">
                Simulated academic enrollment
              </span>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-brand-navy/10 text-xs text-brand-navy/75">
              <div className="flex items-center justify-between">
                <span className="text-brand-navy/65">Target Proficiency:</span>
                <span className="font-semibold text-brand-black">{course.target_level}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-brand-navy/65">Estimated Duration:</span>
                <span className="font-semibold text-brand-black">{course.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-brand-navy/65">Credential:</span>
                <span className="font-semibold text-brand-teal flex items-center gap-1">
                  <Award size={13} /> Official Certificate
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                size="lg"
                fullWidth
                onClick={() => navigate(`/enrollment/${course.id}`)}
                iconRight={<ArrowRight size={18} />}
              >
                ENROLL IN PROGRAM
              </Button>
            </div>

            <div className="flex items-center gap-2 text-xs text-brand-navy/65 justify-center">
              <ShieldCheck size={14} className="text-brand-teal" />
              <span>Academic test sandbox</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
