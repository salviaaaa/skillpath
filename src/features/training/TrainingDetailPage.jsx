import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getEnrollmentById,
  getCourseLessons,
  getTrainingProgress,
  completeLessonProgress,
} from '../../lib/api';
import { getInteractiveLessonsForCourse } from '../../lib/courseModules';
import InteractiveLessonLab from './InteractiveLessonLab';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  CheckCircle2,
  Award,
  ArrowLeft,
  Check,
  Map,
  FileText,
  ArrowRight,
  Clock,
  Target,
  BookOpen,
  PlayCircle,
  Code2,
  HelpCircle,
  ExternalLink,
  Sparkles,
  Lock,
} from 'lucide-react';

const LESSON_TABS = [
  { id: 'overview', label: 'Concepts & Video', icon: BookOpen },
  { id: 'lab', label: 'Code Practice', icon: Code2 },
  { id: 'quiz', label: 'Knowledge Check', icon: HelpCircle },
];

/**
 * TrainingDetailPage — Interactive Learning Roadmap (inspired by roadmap.sh)
 * integrated with domain-specific code-writing labs, video lessons, and
 * Knowledge Check completion gating.
 */
export default function TrainingDetailPage() {
  const { enrollmentId } = useParams();
  const navigate = useNavigate();

  const [enrollment, setEnrollment] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'lab' | 'quiz'
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [mobileView, setMobileView] = useState('roadmap'); // 'roadmap' | 'lesson'
  const [lockedPopup, setLockedPopup] = useState({
    isOpen: false,
    targetTitle: '',
    blockingTitle: '',
    blockingId: null,
  });

  // Per-lesson quiz & lab completion state persisted per enrollment
  const storageKey = `skillpath_roadmap_steps_${enrollmentId}`;
  const [stepProgress, setStepProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const markStepDone = useCallback(
    (lessonId, stepId) => {
      if (!lessonId) return;
      setStepProgress((prev) => {
        if (prev[lessonId]?.[stepId]) return prev;
        const next = {
          ...prev,
          [lessonId]: {
            ...(prev[lessonId] || {}),
            [stepId]: true,
          },
        };
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    },
    [storageKey]
  );

  const clearStepDone = useCallback(
    (lessonId, stepId) => {
      if (!lessonId) return;
      setStepProgress((prev) => {
        if (!prev[lessonId]?.[stepId]) return prev;
        const nextLesson = { ...(prev[lessonId] || {}) };
        delete nextLesson[stepId];
        const next = {
          ...prev,
          [lessonId]: nextLesson,
        };
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    },
    [storageKey]
  );

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const enr = await getEnrollmentById(enrollmentId);
        setEnrollment(enr);
        if (enr) {
          const [rawLessons, prog] = await Promise.all([
            getCourseLessons(enr.course_id),
            getTrainingProgress(enr.id),
          ]);
          const enrichedLessons = getInteractiveLessonsForCourse(enr.courses, rawLessons);
          setLessons(enrichedLessons);
          setProgress(prog);
          if (enrichedLessons.length > 0) {
            setActiveLessonId(enrichedLessons[0].id);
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

  const isNodeUnlocked = (idx) =>
    idx === 0 || lessons.slice(0, idx).every((l) => completedList.includes(l.id));

  const handleSelectNode = (lessonId) => {
    const targetIdx = lessons.findIndex((l) => l.id === lessonId);
    if (targetIdx === -1) return;

    if (!isNodeUnlocked(targetIdx)) {
      const blockingNode = lessons
        .slice(0, targetIdx)
        .find((l) => !completedList.includes(l.id));
      setLockedPopup({
        isOpen: true,
        targetTitle: lessons[targetIdx]?.title || 'Next Node',
        blockingTitle: blockingNode?.title || 'Previous Node',
        blockingId: blockingNode?.id || null,
      });
      return;
    }

    setActiveLessonId(lessonId);
    setActiveTab('overview');
    setMobileView('lesson');
  };

  const handleMarkComplete = async () => {
    if (!activeLesson) return;
    setCompleting(true);
    try {
      const updatedProg = await completeLessonProgress(enrollmentId, activeLesson.id);
      setProgress(updatedProg);

      if (currentLessonIndex < lessons.length - 1) {
        const nextLesson = lessons[currentLessonIndex + 1];
        setActiveLessonId(nextLesson.id);
        setActiveTab('overview');
      }
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading interactive skill roadmap..." />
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
  const currentSteps = stepProgress[activeLesson?.id] || {};
  const isLabPassed = Boolean(isCurrentLessonDone || currentSteps.lab);
  const isQuizPassed = Boolean(isCurrentLessonDone || currentSteps.quiz);
  const canCompleteModule = isLabPassed && isQuizPassed;

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in">
      {/* Top Roadmap Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/my-training')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy/70 hover:text-brand-black transition-colors mb-1.5 cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to My Training
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
              {course?.title}
            </h1>
            <Badge variant="primary" size="sm">
              <Sparkles size={11} className="mr-1 inline" />
              Recommended: {course?.target_level || 'Beginner'}
            </Badge>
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

      {/* Progress Bar toward Official Certificate */}
      <Card className="p-4 sm:p-5 bg-brand-blue/8 border-brand-blue/30">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-2 font-semibold">
          <div className="flex items-center gap-2">
            <Award size={16} className="text-brand-blue shrink-0" />
            <span className="text-brand-black">
              Roadmap Progress toward Official Certificate
            </span>
            <span className="text-xs text-brand-navy/70">
              ({completedList.length}/{lessons.length} Nodes Completed)
            </span>
          </div>
          <span className="text-brand-navy font-bold">{percent}%</span>
        </div>
        <div className="w-full bg-brand-white h-2.5 rounded-full overflow-hidden border border-brand-navy/10">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isAllComplete ? 'bg-brand-teal' : 'bg-brand-blue'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </Card>

      {/* Mobile View Switcher (Roadmap View vs Active Lesson) */}
      <div className="flex lg:hidden border-b border-brand-navy/15 gap-4 text-xs font-semibold">
        <button
          onClick={() => setMobileView('roadmap')}
          className={`pb-2.5 flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            mobileView === 'roadmap'
              ? 'border-brand-blue text-brand-blue'
              : 'border-transparent text-brand-navy/65 hover:text-brand-black'
          }`}
        >
          <Map size={16} />
          <span>Roadmap View ({completedList.length}/{lessons.length})</span>
        </button>
        <button
          onClick={() => setMobileView('lesson')}
          className={`pb-2.5 flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            mobileView === 'lesson'
              ? 'border-brand-blue text-brand-blue'
              : 'border-transparent text-brand-navy/65 hover:text-brand-black'
          }`}
        >
          <FileText size={16} />
          <span>Active Lesson</span>
        </button>
      </div>

      {/* 2-Column Interactive Roadmap + Active Lesson Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Visual Interactive Skill Roadmap (ala roadmap.sh) */}
        <aside
          className={`${
            mobileView === 'roadmap' ? 'block' : 'hidden lg:block'
          } lg:col-span-4`}
        >
          <Card className="p-5 border-brand-navy/15 bg-brand-gray/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Map size={15} className="text-brand-blue" />
                <h3 className="text-xs font-bold text-brand-navy uppercase tracking-wider">
                  Interactive Skill Roadmap
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-brand-navy/65">
                {course?.target_level} Track
              </span>
            </div>

            {/* Start Node */}
            <div className="flex flex-col items-center">
              <div className="px-4 py-1.5 rounded-full bg-brand-navy text-brand-white text-[11px] font-bold tracking-wide shadow-xs">
                START PATH • {course?.target_level?.toUpperCase() || 'SKILLPATH'}
              </div>
              <div className="w-0.5 h-5 bg-brand-navy/25" />
            </div>

            {/* Roadmap Nodes with Vertical Connectors */}
            <div className="relative space-y-0">
              {lessons.map((lesson, idx) => {
                const isDone = completedList.includes(lesson.id);
                const isActive = lesson.id === activeLesson?.id;
                const unlocked = isNodeUnlocked(idx);
                const statusLabel = isDone
                  ? 'Completed'
                  : isActive
                    ? 'In Progress'
                    : unlocked
                      ? 'Available'
                      : 'Locked';

                return (
                  <div key={lesson.id} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => handleSelectNode(lesson.id)}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer relative ${
                        isActive
                          ? 'border-brand-blue bg-brand-white shadow-md ring-2 ring-brand-blue/20'
                          : isDone
                            ? 'border-brand-teal bg-brand-white hover:border-brand-teal/80'
                            : unlocked
                              ? 'border-brand-navy/15 bg-brand-white hover:border-brand-blue/50'
                              : 'border-dashed border-brand-navy/15 bg-brand-white/70 opacity-80 hover:border-brand-navy/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`mt-0.5 h-6 w-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                              isDone
                                ? 'bg-brand-teal text-brand-white'
                                : isActive
                                  ? 'bg-brand-blue text-brand-white'
                                  : 'bg-brand-gray text-brand-navy border border-brand-navy/20'
                            }`}
                          >
                            {isDone ? (
                              <Check size={12} strokeWidth={3} />
                            ) : !unlocked ? (
                              <Lock size={11} />
                            ) : (
                              idx + 1
                            )}
                          </span>
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-navy/55 block">
                              Node 0{idx + 1} • {lesson.duration}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-brand-navy leading-snug">
                              {lesson.title}
                            </h4>
                          </div>
                        </div>

                        <Badge
                          variant={isDone ? 'success' : isActive ? 'primary' : 'default'}
                          size="sm"
                        >
                          {statusLabel}
                        </Badge>
                      </div>

                      {/* Activity Type & Sub-progress pills */}
                      <div className="mt-2.5 pl-8 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-brand-blue/10 text-brand-navy">
                          <Code2 size={11} className="text-brand-blue" />
                          {lesson.activityType || 'Code Practice'}
                        </span>
                        {lesson.video?.duration && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-brand-gray text-brand-navy/75">
                            <PlayCircle size={11} className="text-brand-navy/60" />
                            {lesson.video.duration}
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Connector Line */}
                    <div
                      className={`w-0.5 h-5 ${
                        isDone ? 'bg-brand-teal' : 'bg-brand-navy/20'
                      }`}
                    />
                  </div>
                );
              })}

              {/* Final Certificate Milestone Node */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-full p-3.5 rounded-xl border-2 text-center transition-colors ${
                    isAllComplete
                      ? 'border-brand-teal bg-brand-teal/15 text-brand-black'
                      : 'border-dashed border-brand-navy/25 bg-brand-white/70 text-brand-navy/70'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 text-xs font-bold">
                    {isAllComplete ? (
                      <Award size={16} className="text-brand-teal" />
                    ) : (
                      <Lock size={14} className="text-brand-navy/45" />
                    )}
                    <span>
                      {isAllComplete
                        ? 'Official Certificate Unlocked!'
                        : 'Official SkillPath Certificate'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </aside>

        {/* Right Column: Active Lesson Workspace */}
        <main
          className={`${
            mobileView === 'lesson' ? 'block' : 'hidden lg:block'
          } lg:col-span-8 space-y-5`}
        >
          <Card className="p-5 sm:p-7 space-y-6 border-brand-navy/15 shadow-sm">
            {activeLesson ? (
              <>
                {/* Active Node Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-brand-navy/10 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-mono font-bold text-brand-blue uppercase tracking-wider">
                        Roadmap Node {currentLessonIndex + 1} of {lessons.length}
                      </span>
                      {activeLesson.duration && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-navy/65">
                          <Clock size={12} />
                          {activeLesson.duration}
                        </span>
                      )}
                    </div>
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

                {/* 3-Tab Lesson Navigation */}
                <div className="grid grid-cols-3 gap-2">
                  {LESSON_TABS.map((tab, tIdx) => {
                    const TabIcon = tab.icon;
                    const isTabActive = activeTab === tab.id;
                    const isTabDone =
                      isCurrentLessonDone ||
                      (tab.id === 'lab' && Boolean(currentSteps.lab)) ||
                      (tab.id === 'quiz' && Boolean(currentSteps.quiz));

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          isTabActive
                            ? 'bg-brand-navy text-brand-white border-brand-navy shadow-xs'
                            : 'bg-brand-gray text-brand-navy border-brand-navy/15 hover:bg-brand-blue/10'
                        }`}
                      >
                        <TabIcon size={14} className={isTabActive ? 'text-brand-teal' : ''} />
                        <span className="truncate">
                          {tIdx + 1}. {tab.label}
                        </span>
                        {isTabDone && (
                          <CheckCircle2 size={13} className="text-brand-teal shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: CONCEPTS & VIDEO */}
                {activeTab === 'overview' && (
                  <div className="space-y-5">
                    {/* Concept Summary & Key Takeaways */}
                    <div className="p-4 rounded-xl bg-brand-gray border border-brand-navy/15 space-y-3">
                      <div>
                        <span className="text-xs font-bold text-brand-black block mb-1 uppercase tracking-wider">
                          Concept Summary
                        </span>
                        <p className="text-brand-navy text-sm leading-relaxed">
                          {activeLesson.content}
                        </p>
                      </div>

                      {activeLesson.objectives?.length > 0 && (
                        <div className="pt-2 border-t border-brand-navy/10">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                            <Target size={13} className="text-brand-blue" />
                            Key Takeaways & Objectives
                          </span>
                          <ul className="space-y-1 text-xs sm:text-sm text-brand-navy/85">
                            {activeLesson.objectives.map((obj) => (
                              <li key={obj} className="flex items-start gap-2">
                                <span className="text-brand-teal font-bold mt-0.5">•</span>
                                <span>{obj}</span>
                              </li>
                            ))}
                            {activeLesson.takeaways?.map((tk) => (
                              <li key={tk} className="flex items-start gap-2">
                                <span className="text-brand-blue font-bold mt-0.5">✓</span>
                                <span>{tk}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Video Lesson */}
                    {activeLesson.video?.youtubeId && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy uppercase tracking-wider">
                            <PlayCircle size={14} className="text-brand-blue" />
                            Video Walkthrough: {activeLesson.video.title}
                          </span>
                          <a
                            href={`https://www.youtube.com/watch?v=${activeLesson.video.youtubeId}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"
                          >
                            <span>Watch on YouTube</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>

                        <div className="rounded-xl overflow-hidden border border-brand-navy/15 bg-brand-black aspect-video">
                          <iframe
                            className="w-full h-full"
                            src={`https://www.youtube.com/embed/${activeLesson.video.youtubeId}?rel=0`}
                            title={activeLesson.video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <Button
                        variant="primary"
                        iconRight={<ArrowRight size={15} />}
                        onClick={() => setActiveTab('lab')}
                      >
                        Start Code Practice
                      </Button>
                    </div>
                  </div>
                )}

                {/* TAB 2: CODE PRACTICE */}
                {activeTab === 'lab' && (
                  <div className="space-y-4">
                    <InteractiveLessonLab
                      key={`${activeLesson.id}-lab`}
                      lesson={activeLesson}
                      enrollmentId={enrollmentId}
                      mode="lab"
                      onLabPass={(id) => markStepDone(id, 'lab')}
                      onLabReset={(id) => clearStepDone(id, 'lab')}
                    />

                    <div className="flex justify-end">
                      <Button
                        variant="primary"
                        iconRight={<ArrowRight size={15} />}
                        onClick={() => setActiveTab('quiz')}
                      >
                        Continue to Knowledge Check
                      </Button>
                    </div>
                  </div>
                )}

                {/* TAB 3: KNOWLEDGE CHECK & COMPLETE NODE */}
                {activeTab === 'quiz' && (
                  <div className="space-y-5">
                    <InteractiveLessonLab
                      key={`${activeLesson.id}-quiz`}
                      lesson={activeLesson}
                      enrollmentId={enrollmentId}
                      mode="quiz"
                      quizPassed={isQuizPassed}
                      onQuizPass={(id) => markStepDone(id, 'quiz')}
                      onQuizReset={(id) => clearStepDone(id, 'quiz')}
                    />

                    <div className="pt-4 border-t border-brand-navy/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <span className="text-xs text-brand-navy/70">
                        {isCurrentLessonDone
                          ? '✓ This roadmap node has been completed.'
                          : canCompleteModule
                            ? '✓ Code Practice & Knowledge Check passed! You can now mark this node complete.'
                            : !isLabPassed && !isQuizPassed
                              ? 'Complete Code Practice and Knowledge Check to unlock completion.'
                              : !isLabPassed
                                ? 'Complete all tasks in Code Practice to unlock completion.'
                                : 'Answer the Knowledge Check correctly above to unlock completion.'}
                      </span>

                      <Button
                        onClick={handleMarkComplete}
                        disabled={isCurrentLessonDone || !canCompleteModule}
                        loading={completing}
                        icon={<CheckCircle2 size={17} />}
                        variant={isCurrentLessonDone ? 'outline' : 'success'}
                      >
                        {isCurrentLessonDone ? 'COMPLETED' : 'MARK AS COMPLETE'}
                      </Button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12 text-brand-navy/65">
                Select a node from the Skill Roadmap to begin.
              </div>
            )}
          </Card>

          {/* Previous / Next Node Footer */}
          <div className="flex items-center justify-between pt-1">
            <Button
              variant="outline"
              size="sm"
              disabled={currentLessonIndex <= 0}
              onClick={() => handleSelectNode(lessons[currentLessonIndex - 1]?.id)}
              icon={<ArrowLeft size={14} />}
            >
              Previous Node
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={currentLessonIndex >= lessons.length - 1}
              onClick={() => handleSelectNode(lessons[currentLessonIndex + 1]?.id)}
              iconRight={<ArrowRight size={14} />}
            >
              Next Node
            </Button>
          </div>
        </main>
      </div>

      {/* Locked Roadmap Node Popup Modal */}
      <Modal
        isOpen={lockedPopup.isOpen}
        onClose={() => setLockedPopup((prev) => ({ ...prev, isOpen: false }))}
        title="Roadmap Node Locked"
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-brand-blue/8 border border-brand-blue/20">
            <Lock size={18} className="text-brand-blue shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-brand-navy leading-relaxed space-y-1">
              <p>
                You cannot open <strong>{lockedPopup.targetTitle}</strong> yet.
              </p>
              <p className="text-brand-navy/80">
                Please complete <strong>{lockedPopup.blockingTitle}</strong> (Code Practice &amp; Knowledge Check) and click{' '}
                <strong>MARK AS COMPLETE</strong> first to unlock the next roadmap node.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            {lockedPopup.blockingId && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const targetId = lockedPopup.blockingId;
                  setLockedPopup((prev) => ({ ...prev, isOpen: false }));
                  setActiveLessonId(targetId);
                  setActiveTab('overview');
                  setMobileView('lesson');
                }}
              >
                Go to Required Node
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLockedPopup((prev) => ({ ...prev, isOpen: false }))}
            >
              Got It
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
