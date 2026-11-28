import { useState, useEffect } from 'react';
import { getCourses, getCategories, createCourse, updateCourse, deleteCourse } from '../../lib/api';
import { formatCurrency, SKILL_LEVELS } from '../../utils/constants';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Plus, Edit2, Trash2, Search, BookOpen, Clock, AlertTriangle } from 'lucide-react';

export default function CourseListPage() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category_id: '',
    target_level: SKILL_LEVELS.BEGINNER,
    duration: '4 Weeks',
    price: 250,
    description: '',
  });

  // Delete modal state
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [coursesData, categoriesData] = await Promise.all([
        getCourses(),
        getCategories(),
      ]);
      setCourses(coursesData);
      setCategories(categoriesData);
      if (categoriesData.length > 0 && !formData.category_id) {
        setFormData((prev) => ({ ...prev, category_id: categoriesData[0].id }));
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
    setEditingCourse(null);
    setFormData({
      title: '',
      category_id: categories[0]?.id || '',
      target_level: SKILL_LEVELS.BEGINNER,
      duration: '4 Weeks',
      price: 250,
      description: '',
    });
    setIsModalOpen(true);
  }

  function handleOpenEdit(course) {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      category_id: course.category_id || course.category || categories[0]?.id || '',
      target_level: course.target_level || SKILL_LEVELS.BEGINNER,
      duration: course.duration || '4 Weeks',
      price: course.price || 0,
      description: course.description || '',
    });
    setIsModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingCourse) {
        await updateCourse(editingCourse.id, formData);
      } else {
        await createCourse(formData);
      }
      setIsModalOpen(false);
      await loadData();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    await deleteCourse(id);
    setDeleteConfirmId(null);
    await loadData();
  }

  const filteredCourses = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      selectedCategory === 'all' ||
      c.category_id === selectedCategory ||
      c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
            Course Management
          </h1>
          <p className="text-brand-navy/75 text-xs sm:text-sm mt-1">
            Create, edit curriculum metadata, and manage course offerings across skill tracks.
          </p>
        </div>
        <Button onClick={handleOpenCreate} icon={<Plus size={17} />} size="md">
          Add New Course
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4 sm:p-5 border-brand-navy/15 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-navy/45" size={17} />
            <input
              type="text"
              placeholder="Search courses by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-brand-navy/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-brand-white text-brand-black placeholder:text-brand-navy/40"
            />
          </div>

          <div className="sm:w-60 shrink-0">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-brand-navy/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-brand-white text-brand-navy"
            >
              <option value="all">All Tracks ({courses.length})</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Courses Display */}
      {loading ? (
        <div className="py-20 flex justify-center">
          <LoadingSpinner size="lg" text="Loading course database..." />
        </div>
      ) : filteredCourses.length === 0 ? (
        <Card className="text-center py-16 p-6 space-y-4 border-brand-navy/15">
          <div className="w-16 h-16 rounded-2xl bg-brand-gray text-brand-navy/45 flex items-center justify-center mx-auto">
            <BookOpen size={36} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-brand-black">No courses match your filter</h3>
            <p className="text-xs sm:text-sm text-brand-navy/65 mt-1">Try adjusting your search query or selected track.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => { setSearch(''); setSelectedCategory('all'); }}>
            Reset Filters
          </Button>
        </Card>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block bg-brand-white rounded-2xl border border-brand-navy/15 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-brand-gray text-brand-navy/70 font-bold uppercase text-[11px] tracking-wider border-b border-brand-navy/15">
                  <tr>
                    <th className="px-5 py-3.5">Course Title</th>
                    <th className="px-5 py-3.5">Proficiency</th>
                    <th className="px-5 py-3.5">Duration</th>
                    <th className="px-5 py-3.5">Tuition Fee</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-navy/10">
                  {filteredCourses.map((c) => (
                    <tr key={c.id} className="hover:bg-brand-gray/60 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-brand-black">{c.title}</div>
                        <div className="text-xs text-brand-navy/65 line-clamp-1 max-w-sm mt-0.5">
                          {c.description}
                        </div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <Badge
                          variant={
                            c.target_level === 'Advanced'
                              ? 'advanced'
                              : c.target_level === 'Intermediate'
                              ? 'intermediate'
                              : 'beginner'
                          }
                          size="sm"
                          dot
                        >
                          {c.target_level}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-brand-navy/75 whitespace-nowrap text-xs font-medium">
                        {c.duration}
                      </td>
                      <td className="px-5 py-4 font-bold text-brand-black whitespace-nowrap">
                        {formatCurrency(c.price)}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(c)}
                            className="p-1.5 rounded-lg text-brand-navy/65 hover:text-brand-blue hover:bg-brand-blue/10 transition-colors cursor-pointer"
                            title="Edit Course"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(c.id)}
                            className="p-1.5 rounded-lg text-brand-navy/65 hover:text-brand-black hover:bg-brand-gray transition-colors cursor-pointer"
                            title="Delete Course"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View (Cards stacked cleanly for phones) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filteredCourses.map((c) => (
              <Card key={c.id} className="p-5 space-y-3 border-brand-navy/15">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-brand-black text-base">{c.title}</h3>
                    <p className="text-xs text-brand-navy/70 line-clamp-2 mt-1">{c.description}</p>
                  </div>
                  <Badge
                    variant={
                      c.target_level === 'Advanced'
                        ? 'advanced'
                        : c.target_level === 'Intermediate'
                        ? 'intermediate'
                        : 'beginner'
                    }
                    size="sm"
                  >
                    {c.target_level}
                  </Badge>
                </div>

                <div className="pt-2 border-t border-brand-navy/10 flex items-center justify-between text-xs text-brand-navy/75">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock size={13} className="text-brand-navy/45" />
                    {c.duration}
                  </span>
                  <span className="font-bold text-brand-black text-sm">
                    {formatCurrency(c.price)}
                  </span>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2 border-t border-brand-navy/10">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenEdit(c)}
                    icon={<Edit2 size={14} />}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setDeleteConfirmId(c.id)}
                    icon={<Trash2 size={14} />}
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Add / Edit Course Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCourse ? 'Edit Training Program' : 'Create New Course'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Course Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Advanced Web Development"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs sm:text-sm font-medium text-brand-navy">
                Category Track
              </label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full rounded-xl border border-brand-navy/20 bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                required
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs sm:text-sm font-medium text-brand-navy">
                Target Proficiency
              </label>
              <select
                value={formData.target_level}
                onChange={(e) => setFormData({ ...formData, target_level: e.target.value })}
                className="w-full rounded-xl border border-brand-navy/20 bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
                required
              >
                <option value={SKILL_LEVELS.BEGINNER}>Beginner (0–40%)</option>
                <option value={SKILL_LEVELS.INTERMEDIATE}>Intermediate (41–75%)</option>
                <option value={SKILL_LEVELS.ADVANCED}>Advanced (76–100%)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Estimated Duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g. 6 Weeks"
              required
            />
            <Input
              label="Tuition Fee (RM)"
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              min="0"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs sm:text-sm font-medium text-brand-navy">
              Course Description & Syllabus
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              placeholder="Detailed explanation of curriculum modules and learning objectives..."
              className="w-full rounded-xl border border-brand-navy/20 bg-brand-white px-3.5 py-2.5 text-sm text-brand-black placeholder:text-brand-navy/40 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue resize-none"
              required
            />
          </div>

          <div className="pt-4 border-t border-brand-navy/10 flex justify-end gap-2.5">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              {editingCourse ? 'Save Changes' : 'Create Course'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Deletion"
        size="sm"
      >
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-gray text-brand-black flex items-center justify-center mx-auto">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h3 className="font-bold text-brand-black text-base">Delete this course?</h3>
            <p className="text-xs text-brand-navy/65 mt-1">
              This action will remove the program from candidate recommendations and catalog listings.
            </p>
          </div>
          <div className="flex justify-center gap-2.5 pt-2">
            <Button variant="outline" size="sm" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={() => handleDelete(deleteConfirmId)}>
              Delete Course
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
