import { useState, useEffect } from 'react';
import {
  getAllQuestions,
  getCategories,
  createQuestion,
  deleteQuestion,
} from '../../lib/api';
import { SCORE_THRESHOLDS } from '../../utils/constants';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  ClipboardCheck,
  Plus,
  Trash2,
  FolderKanban,
  Sliders,
  CheckCircle2,
  Search,
  Check,
  AlertTriangle,
  Code,
  BarChart3,
  Palette,
  HelpCircle,
} from 'lucide-react';

const ICON_MAP = {
  Code: <Code size={24} className="text-brand-blue" />,
  BarChart3: <BarChart3 size={24} className="text-brand-teal" />,
  Palette: <Palette size={24} className="text-brand-navy" />,
};

export default function AssessmentConfigPage() {
  const [activeTab, setActiveTab] = useState('questions'); // 'questions' | 'categories' | 'rules'
  const [questions, setQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Add Question Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    category_id: '',
    question: '',
    option_a: '',
    option_b: '',
    option_c: '',
    option_d: '',
    correct_answer: 'a',
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [qData, cData] = await Promise.all([
        getAllQuestions(),
        getCategories(),
      ]);
      setQuestions(qData);
      setCategories(cData);
      if (cData.length > 0 && !formData.category_id) {
        setFormData((prev) => ({ ...prev, category_id: cData[0].id }));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleOpenCreate() {
    setFormData({
      category_id: categories[0]?.id || '',
      question: '',
      option_a: '',
      option_b: '',
      option_c: '',
      option_d: '',
      correct_answer: 'a',
    });
    setIsModalOpen(true);
  }

  async function handleSubmitQuestion(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createQuestion(formData);
      setIsModalOpen(false);
      await loadData();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteQuestion(id) {
    await deleteQuestion(id);
    setDeleteConfirmId(null);
    await loadData();
  }

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.question.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      filterCategory === 'all' ||
      q.category_id === filterCategory ||
      (filterCategory === 'cat-web' && q.category_id?.includes('web'));
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
            Assessment Configuration
          </h1>
          <p className="text-brand-navy/75 text-xs sm:text-sm mt-1">
            Manage question banks, response keys, tracks, and scoring thresholds.
          </p>
        </div>
        {activeTab === 'questions' && (
          <Button onClick={handleOpenCreate} icon={<Plus size={17} />} size="md">
            Add Question
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-brand-navy/15 gap-2 sm:gap-6 overflow-x-auto text-xs sm:text-sm">
        <button
          onClick={() => setActiveTab('questions')}
          className={`pb-3 font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'questions'
              ? 'border-brand-blue text-brand-blue'
              : 'border-transparent text-brand-navy/65 hover:text-brand-black'
          }`}
        >
          <ClipboardCheck size={18} />
          <span>Question Bank ({questions.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`pb-3 font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'categories'
              ? 'border-brand-blue text-brand-blue'
              : 'border-transparent text-brand-navy/65 hover:text-brand-black'
          }`}
        >
          <FolderKanban size={18} />
          <span>Categories ({categories.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`pb-3 font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'rules'
              ? 'border-brand-blue text-brand-blue'
              : 'border-transparent text-brand-navy/65 hover:text-brand-black'
          }`}
        >
          <Sliders size={18} />
          <span>Scoring Rules</span>
        </button>
      </div>

      {/* Tab 1: Questions Bank */}
      {activeTab === 'questions' && (
        <div className="space-y-4">
          <Card className="p-4 sm:p-5 border-brand-navy/15 shadow-sm">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-navy/45" size={17} />
                <input
                  type="text"
                  placeholder="Search assessment questions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-brand-navy/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-brand-white text-brand-black placeholder:text-brand-navy/40"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="text-xs sm:text-sm border border-brand-navy/20 rounded-xl px-3.5 py-2.5 bg-brand-white text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </Card>

          {loading ? (
            <div className="py-20 flex justify-center">
              <LoadingSpinner size="lg" text="Loading questions database..." />
            </div>
          ) : filteredQuestions.length === 0 ? (
            <Card className="text-center py-16 p-6 space-y-4 border-brand-navy/15">
              <ClipboardCheck className="mx-auto text-brand-navy/45" size={40} />
              <h3 className="text-base font-bold text-brand-black">No questions found</h3>
              <p className="text-xs sm:text-sm text-brand-navy/65">Add questions or adjust your search filter.</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredQuestions.map((q, idx) => {
                const categoryName = categories.find((c) => c.id === q.category_id)?.name || 'General';
                return (
                  <Card key={q.id} className="p-4 sm:p-5 border-brand-navy/15 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-lg bg-brand-gray text-brand-navy font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div>
                          <Badge variant="primary" size="sm" className="mb-1">{categoryName}</Badge>
                          <h4 className="font-bold text-brand-black text-sm sm:text-base leading-snug">
                            {q.question}
                          </h4>
                        </div>
                      </div>

                      <button
                        onClick={() => setDeleteConfirmId(q.id)}
                        className="p-1.5 rounded-lg text-brand-navy/50 hover:text-brand-black hover:bg-brand-gray transition-colors cursor-pointer shrink-0"
                        title="Delete Question"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Options list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2 border-t border-brand-navy/10">
                      {[
                        { key: 'a', text: q.option_a },
                        { key: 'b', text: q.option_b },
                        { key: 'c', text: q.option_c },
                        { key: 'd', text: q.option_d },
                      ].map(({ key, text }) => {
                        const isCorrect = q.correct_answer === key;
                        return (
                          <div
                            key={key}
                            className={`p-2.5 rounded-xl border flex items-center gap-2 ${
                              isCorrect
                                ? 'border-brand-teal bg-brand-teal/15 text-brand-navy font-bold'
                                : 'border-brand-navy/15 bg-brand-gray text-brand-navy'
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono font-bold uppercase shrink-0 ${
                                isCorrect ? 'bg-brand-teal text-brand-black' : 'bg-brand-white text-brand-navy border border-brand-navy/15'
                              }`}
                            >
                              {key}
                            </span>
                            <span className="truncate flex-1">{text}</span>
                            {isCorrect && (
                              <span className="text-[10px] uppercase font-bold text-brand-navy flex items-center gap-0.5 shrink-0">
                                <Check size={11} strokeWidth={3} className="text-brand-teal" /> Correct
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Categories */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Card key={cat.id} className="p-6 border-brand-navy/15 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-brand-gray flex items-center justify-center">
                  {ICON_MAP[cat.icon] || <HelpCircle size={24} className="text-brand-blue" />}
                </div>
                <Badge variant="success" size="sm" dot>Active Track</Badge>
              </div>
              <div>
                <h3 className="text-lg font-bold text-brand-black">{cat.name}</h3>
                <p className="text-xs sm:text-sm text-brand-navy/70 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </div>
              <div className="pt-3 border-t border-brand-navy/10 flex items-center justify-between text-xs text-brand-navy/65 font-medium">
                <span>10 Questions / Assessment</span>
                <span>Rule-Matched</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Tab 3: Rules & Thresholds */}
      {activeTab === 'rules' && (
        <Card className="p-6 sm:p-8 space-y-6 border-brand-navy/15 shadow-sm">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-brand-black">
              Rule-Based Recommendation Thresholds
            </h3>
            <p className="text-xs sm:text-sm text-brand-navy/70 mt-1">
              Assessment scores are evaluated with integer percentage: <code className="bg-brand-gray px-2 py-0.5 rounded font-mono text-brand-blue font-semibold text-xs">round((correct / total) * 100)</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SCORE_THRESHOLDS.map((t) => (
              <div
                key={t.level}
                className="border border-brand-navy/15 rounded-2xl p-5 bg-brand-gray space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-brand-black text-base">{t.level}</h4>
                  <Badge variant={t.level === 'Advanced' ? 'advanced' : t.level === 'Intermediate' ? 'intermediate' : 'beginner'}>
                    {t.min}% – {t.max}%
                  </Badge>
                </div>
                <p className="text-xs text-brand-navy/75 leading-relaxed">
                  {t.level === 'Beginner' && 'Maps to beginner curriculum to build foundational principles and syntax knowledge.'}
                  {t.level === 'Intermediate' && 'Maps to intermediate tracks with hands-on application and practical real-world exercises.'}
                  {t.level === 'Advanced' && 'Maps to advanced specialized tracks focused on production architecture and mastery.'}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 bg-brand-teal/15 rounded-2xl border border-brand-teal/40 text-xs sm:text-sm text-brand-navy">
            <CheckCircle2 size={18} className="text-brand-teal shrink-0 mt-0.5" />
            <span>
              <strong>Deterministic Logic:</strong> The recommendation logic operates on verified database criteria. Users scoring in a given band always receive their matched curriculum recommendation.
            </span>
          </div>
        </Card>
      )}

      {/* Add Question Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Assessment Question"
        size="lg"
      >
        <form onSubmit={handleSubmitQuestion} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs sm:text-sm font-medium text-brand-navy">Category Track</label>
            <select
              value={formData.category_id}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              className="w-full text-sm border border-brand-navy/20 rounded-xl px-3.5 py-2.5 bg-brand-white text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
              required
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs sm:text-sm font-medium text-brand-navy">Question Text</label>
            <textarea
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              rows={2}
              placeholder="e.g. Which CSS property is used to specify flexbox container layout?"
              className="w-full text-sm border border-brand-navy/20 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue resize-none bg-brand-white text-brand-black placeholder:text-brand-navy/40"
              required
            />
          </div>

          <div className="space-y-2.5 pt-2">
            <label className="block text-xs sm:text-sm font-bold text-brand-navy">
              Multiple-Choice Options & Answer Key
            </label>
            <p className="text-xs text-brand-navy/65">Select the radio button corresponding to the correct answer.</p>

            {['a', 'b', 'c', 'd'].map((opt) => (
              <div
                key={opt}
                className={`flex items-center gap-2.5 p-2 rounded-xl border transition-colors ${
                  formData.correct_answer === opt
                    ? 'border-brand-teal bg-brand-teal/15'
                    : 'border-brand-navy/15 bg-brand-white'
                }`}
              >
                <input
                  type="radio"
                  name="correct_answer"
                  value={opt}
                  checked={formData.correct_answer === opt}
                  onChange={(e) => setFormData({ ...formData, correct_answer: e.target.value })}
                  className="w-4 h-4 accent-brand-teal cursor-pointer ml-1"
                />
                <span className="font-mono text-xs uppercase font-bold text-brand-navy w-5">
                  {opt}:
                </span>
                <input
                  type="text"
                  value={formData[`option_${opt}`]}
                  onChange={(e) => setFormData({ ...formData, [`option_${opt}`]: e.target.value })}
                  placeholder={`Option ${opt.toUpperCase()} text`}
                  className="flex-1 text-sm border-0 bg-transparent focus:outline-none text-brand-black placeholder:text-brand-navy/40"
                  required
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-brand-navy/10">
            <Button variant="outline" onClick={() => setIsModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              Save Question
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Question"
        size="sm"
      >
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-gray text-brand-black flex items-center justify-center mx-auto">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h3 className="font-bold text-brand-black text-base">Delete this question?</h3>
            <p className="text-xs text-brand-navy/65 mt-1">
              It will be permanently removed from the assessment pool.
            </p>
          </div>
          <div className="flex justify-center gap-2.5 pt-2">
            <Button variant="outline" size="sm" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={() => handleDeleteQuestion(deleteConfirmId)}>
              Delete Question
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
