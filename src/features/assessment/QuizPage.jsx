import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuestionsByCategory, submitAssessmentQuiz, getCategories } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { ArrowRight, AlertCircle, Check, ArrowLeft } from 'lucide-react';

/**
 * QuizPage — 10-question assessment screen.
 * Strictly uses the SkillPath brand palette.
 */
export default function QuizPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [questions, setQuestions] = useState([]);
  const [categoryName, setCategoryName] = useState('Assessment');
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [qData, catList] = await Promise.all([
          getQuestionsByCategory(categoryId),
          getCategories(),
        ]);
        setQuestions(qData);
        const cat = catList.find((c) => c.id === categoryId);
        if (cat) setCategoryName(cat.name);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [categoryId]);

  const currentQ = questions[currentIndex];
  const total = questions.length;
  const progressPercent = total > 0 ? Math.round(((currentIndex + 1) / total) * 100) : 0;
  const currentAnswer = currentQ ? answers[currentQ.id] : undefined;

  const handleSelectOption = (option) => {
    if (!currentQ) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: option }));
    setError('');
  };

  const handleNext = async () => {
    if (!currentAnswer) {
      setError('Please choose an answer before moving forward.');
      return;
    }

    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
      setError('');
    } else {
      setSubmitting(true);
      try {
        const result = await submitAssessmentQuiz(categoryId, answers, user?.id || 'demo-user');
        navigate(`/assessment/result/${result.result_id || result.id}`);
      } catch (err) {
        setError(err.message || 'Submission failed. Please try again.');
        setSubmitting(false);
      }
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setError('');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading quiz questions..." />
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <div className="h-12 w-12 bg-brand-gray text-brand-navy rounded-xl flex items-center justify-center mx-auto">
          <AlertCircle size={28} />
        </div>
        <h2 className="text-xl font-bold text-brand-black">No Questions Available</h2>
        <p className="text-brand-navy/70 text-sm">
          Questions for this category are being prepared. Please check back soon or try another track.
        </p>
        <Button onClick={() => navigate('/assessment/category')}>
          Back to Categories
        </Button>
      </Card>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Category & Progress Header */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="primary" dot>{categoryName}</Badge>
            <span className="text-xs text-brand-navy/65 font-medium">Multiple-Choice Quiz</span>
          </div>
          <div className="text-xs font-semibold text-brand-navy/75 flex items-center gap-2">
            <span>Question {currentIndex + 1} of {total}</span>
            <span className="text-brand-navy/30">•</span>
            <span className="text-brand-blue">{progressPercent}% Completed</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-brand-navy/15 h-2 rounded-full overflow-hidden">
          <div
            className="bg-brand-blue h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step dots on tablet/desktop */}
        <div className="hidden sm:flex items-center justify-between gap-1 pt-1">
          {questions.map((q, idx) => {
            const isAnswered = !!answers[q.id];
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  setError('');
                }}
                className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-brand-blue'
                    : isAnswered
                    ? 'bg-brand-teal'
                    : 'bg-brand-navy/15 hover:bg-brand-navy/30'
                }`}
                title={`Question ${idx + 1}`}
              />
            );
          })}
        </div>
      </div>

      {/* Main Question Card */}
      <Card className="p-6 sm:p-8 space-y-6 shadow-sm border-brand-navy/15">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold text-brand-blue uppercase tracking-wider">
            Question #{currentIndex + 1}
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-brand-black leading-snug">
            {currentQ.question}
          </h2>
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-1">
          {[
            { key: 'a', text: currentQ.option_a },
            { key: 'b', text: currentQ.option_b },
            { key: 'c', text: currentQ.option_c },
            { key: 'd', text: currentQ.option_d },
          ].map(({ key, text }) => {
            const isSelected = currentAnswer === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectOption(key)}
                className={`
                  w-full text-left p-4 rounded-xl border-2 transition-all duration-150 flex items-center justify-between gap-3 group cursor-pointer
                  ${isSelected
                    ? 'border-brand-blue bg-brand-blue/8 text-brand-navy font-semibold shadow-xs'
                    : 'border-brand-navy/15 hover:border-brand-navy/35 bg-brand-white hover:bg-brand-gray text-brand-navy'
                  }
                `}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`
                      h-8 w-8 rounded-lg flex items-center justify-center font-bold text-xs uppercase font-mono shrink-0 transition-colors
                      ${isSelected
                        ? 'bg-brand-blue text-brand-white shadow-xs'
                        : 'bg-brand-gray text-brand-navy group-hover:bg-brand-navy/10'
                      }
                    `}
                  >
                    {key}
                  </span>
                  <span className={`text-sm leading-relaxed ${isSelected ? 'font-semibold text-brand-black' : 'text-brand-navy'}`}>
                    {text}
                  </span>
                </div>

                <div
                  className={`
                    h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-all
                    ${isSelected
                      ? 'border-brand-blue bg-brand-blue text-brand-white'
                      : 'border-brand-navy/30 bg-brand-white'
                    }
                  `}
                >
                  {isSelected && <Check size={12} strokeWidth={3} />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Error message */}
        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-300 text-xs sm:text-sm text-red-600 font-medium flex items-center gap-2 animate-fade-in">
            <AlertCircle size={16} className="text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="pt-4 border-t border-brand-navy/10 flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={handlePrev}
            disabled={currentIndex === 0 || submitting}
            icon={<ArrowLeft size={16} />}
          >
            Previous
          </Button>

          <Button
            size="md"
            onClick={handleNext}
            loading={submitting}
            iconRight={<ArrowRight size={16} />}
            variant={currentIndex === total - 1 ? 'success' : 'primary'}
          >
            {currentIndex === total - 1 ? 'SUBMIT ASSESSMENT' : 'NEXT QUESTION'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
