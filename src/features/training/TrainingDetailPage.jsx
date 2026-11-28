import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getEnrollmentById,
  getCourseLessons,
  getTrainingProgress,
  completeLessonProgress,
} from '../../lib/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  CheckCircle2,
  Award,
  ArrowLeft,
  ChevronRight,
  Check,
  List,
  FileText,
  ArrowRight,
} from 'lucide-react';

/**
 * TrainingDetailPage — interactive learning classroom with modular curriculum.
 * Strictly uses the SkillPath brand palette.
 */
export default function TrainingDetailPage() {
  const { enrollmentId } = useParams();
  const navigate = useNavigate();

  const [enrollment, setEnrollment] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [mobileTab, setMobileTab] = useState('lesson'); // 'lesson' | 'curriculum'

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const enr = await getEnrollmentById(enrollmentId);
        setEnrollment(enr);
        if (enr) {
          const [lessonList, prog] = await Promise.all([
            getCourseLessons(enr.course_id),
            getTrainingProgress(enr.id),
          ]);
          setLessons(lessonList);
          setProgress(prog);
          if (lessonList.length > 0) {
            setActiveLessonId(lessonList[0].id);
          }
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [enrollmentId]);

  const activeLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];
  const completedList = progress?.completed_lessons || [];
  const isCurrentLessonDone = activeLesson && completedList.includes(activeLesson.id);
  const percent = progress?.progress_percentage || 0;
  const isAllComplete = percent >= 100;

  const currentLessonIndex = lessons.findIndex((l) => l.id === activeLesson?.id);

  const handleMarkComplete = async () => {
    if (!activeLesson) return;
    setCompleting(true);
    try {
      const updatedProg = await completeLessonProgress(enrollmentId, activeLesson.id);
      setProgress(updatedProg);

      if (currentLessonIndex < lessons.length - 1) {
        setActiveLessonId(lessons[currentLessonIndex + 1].id);
      }
    } finally {
      setCompleting(false);
    }
  };

  const handleSelectLesson = (id) => {
    setActiveLessonId(id);
    setMobileTab('lesson');
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading training classroom & lessons..." />
      </div>
    );
  }

  if (!enrollment) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <h2 className="text-xl font-bold text-brand-black">Training Record Not Found</h2>
        <Button onClick={() => navigate('/my-training')}>Back to My Training</Button>
      </Card>
    );
  }

  const course = enrollment.courses;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/my-training')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy/70 hover:text-brand-black transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to My Training
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
              {course?.title}
            </h1>
            <Badge variant="primary" size="sm">{course?.target_level}</Badge>
          </div>
        </div>

        {isAllComplete && (
          <Button
            variant="success"
            size="md"
            icon={<Award size={16} />}
            onClick={() => navigate('/certificates')}
          >
            VIEW OFFICIAL CERTIFICATE
          </Button>
        )}
      </div>

      {/* Progress Bar Card */}
      <Card className="p-4 sm:p-5 bg-brand-blue/8 border-brand-blue/30">
        <div className="flex items-center justify-between text-xs sm:text-sm mb-2 font-semibold">
          <div className="flex items-center gap-2">
            <span className="text-brand-black">Overall Course Progress</span>
            {isAllComplete && (
              <span className="text-xs font-bold text-brand-navy bg-brand-teal/25 px-2 py-0.5 rounded-full">
                100% Completed
              </span>
            )}
          </div>
          <span className="text-brand-navy font-bold">{percent}% Completed</span>
        </div>
        <div className="w-full bg-brand-white h-2 rounded-full overflow-hidden border border-brand-navy/10">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isAllComplete ? 'bg-brand-teal' : 'bg-brand-blue'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </Card>

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden border-b border-brand-navy/15 gap-4 text-xs font-semibold">
        <button
          onClick={() => setMobileTab('lesson')}
          className={`pb-2.5 flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            mobileTab === 'lesson'
              ? 'border-brand-blue text-brand-blue'
              : 'border-transparent text-brand-navy/65 hover:text-brand-black'
          }`}
        >
          <FileText size={16} />
          <span>Active Lesson</span>
        </button>
        <button
          onClick={() => setMobileTab('curriculum')}
          className={`pb-2.5 flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            mobileTab === 'curriculum'
              ? 'border-brand-blue text-brand-blue'
              : 'border-transparent text-brand-navy/65 hover:text-brand-black'
          }`}
        >
          <List size={16} />
          <span>Curriculum ({completedList.length}/{lessons.length})</span>
        </button>
      </div>

      {/* Classroom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Curriculum Lessons List (Sidebar) */}
        <div className={`${mobileTab === 'curriculum' ? 'block' : 'hidden lg:block'} space-y-3`}>
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-brand-navy/70 uppercase tracking-wider">
              Lessons Overview ({lessons.length})
            </h3>
            <span className="text-xs text-brand-navy/55 font-medium">
              {completedList.length} done
            </span>
          </div>

          <div className="space-y-2">
            {lessons.map((lesson, idx) => {
              const isActive = lesson.id === activeLesson?.id;
              const isDone = completedList.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => handleSelectLesson(lesson.id)}
                  className={`
                    w-full text-left p-3.5 rounded-xl border transition-colors flex items-center justify-between text-xs sm:text-sm cursor-pointer
                    ${isActive
                      ? 'border-brand-blue bg-brand-blue/10 font-bold text-brand-navy shadow-xs'
                      : 'border-brand-navy/15 bg-brand-white hover:bg-brand-gray text-brand-navy'
                    }
                  `}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <span className="text-xs font-mono font-bold text-brand-navy/50 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="truncate">{lesson.title}</span>
                  </div>

                  {isDone ? (
                    <span className="h-5 w-5 rounded-full bg-brand-teal/20 text-brand-navy flex items-center justify-center shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </span>
                  ) : (
                    <ChevronRight size={14} className="text-brand-navy/45 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lesson Content Area */}
        <div className={`${mobileTab === 'lesson' ? 'block' : 'hidden lg:block'} lg:col-span-2 space-y-6`}>
          <Card className="p-6 sm:p-8 space-y-6 border-brand-navy/15 shadow-sm">
            {activeLesson ? (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-brand-navy/10 pb-4">
                  <div>
                    <span className="text-xs font-mono font-bold text-brand-blue uppercase tracking-wider block">
                      Lesson #{currentLessonIndex + 1} of {lessons.length}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-brand-black mt-1">
                      {activeLesson.title}
                    </h2>
                  </div>
                  {isCurrentLessonDone ? (
                    <Badge variant="success" dot className="self-start sm:self-auto">
                      Completed
                    </Badge>
                  ) : (
                    <Badge variant="primary" dot className="self-start sm:self-auto">
                      In Progress
                    </Badge>
                  )}
                </div>

                <div className="space-y-4 text-brand-navy text-xs sm:text-sm leading-relaxed">
                  <div className="p-4 rounded-xl bg-brand-gray border border-brand-navy/15">
                    <span className="text-xs font-bold text-brand-black block mb-1 uppercase tracking-wider">
                      Module Content & Objectives
                    </span>
                    <p className="text-brand-navy text-sm">{activeLesson.content}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-brand-navy text-brand-white space-y-2 text-xs font-mono">
                    <span className="text-brand-teal block font-sans font-bold uppercase tracking-wider text-xs">
                      Practical Activity Checklist
                    </span>
                    <p className="flex items-center gap-2">
                      <span className="text-brand-teal font-bold">1.</span> Read and review module theoretical principles.
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-brand-teal font-bold">2.</span> Execute hands-on practical exercises in your development environment.
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-brand-teal font-bold">3.</span> Click &quot;MARK AS COMPLETE&quot; below to record progress toward certification.
                    </p>
                  </div>
                </div>

                {/* Completion Action */}
                <div className="pt-4 border-t border-brand-navy/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <span className="text-xs text-brand-navy/65">
                    {isCurrentLessonDone
                      ? '✓ Activity completed for this module'
                      : 'Click below when you have completed this lesson'}
                  </span>

                  <Button
                    onClick={handleMarkComplete}
                    disabled={isCurrentLessonDone}
                    loading={completing}
                    icon={<CheckCircle2 size={17} />}
                    variant={isCurrentLessonDone ? 'outline' : 'primary'}
                  >
                    {isCurrentLessonDone ? 'COMPLETED' : 'MARK AS COMPLETE'}
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-brand-navy/65">Select a lesson to begin.</div>
            )}
          </Card>

          {/* Previous / Next Lesson Footer */}
          <div className="flex items-center justify-between pt-1">
            <Button
              variant="outline"
              size="sm"
              disabled={currentLessonIndex <= 0}
              onClick={() => handleSelectLesson(lessons[currentLessonIndex - 1]?.id)}
              icon={<ArrowLeft size={14} />}
            >
              Previous Lesson
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={currentLessonIndex >= lessons.length - 1}
              onClick={() => handleSelectLesson(lessons[currentLessonIndex + 1]?.id)}
              iconRight={<ArrowRight size={14} />}
            >
              Next Lesson
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
