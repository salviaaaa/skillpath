import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories } from '../../lib/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  Code,
  BarChart3,
  Palette,
  ArrowRight,
  Clock,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  Code: <Code size={28} className="text-brand-blue" />,
  BarChart3: <BarChart3 size={28} className="text-brand-teal" />,
  Palette: <Palette size={28} className="text-brand-navy" />,
};

const THEME_MAP = {
  Code: {
    bg: 'bg-brand-blue/12',
    badgeVariant: 'primary',
    tag: 'Web Track',
  },
  BarChart3: {
    bg: 'bg-brand-teal/15',
    badgeVariant: 'success',
    tag: 'Data Track',
  },
  Palette: {
    bg: 'bg-brand-navy/10',
    badgeVariant: 'secondary',
    tag: 'Design Track',
  },
};

/**
 * CategorySelectionPage — choose assessment track.
 * Strictly uses the SkillPath brand palette.
 */
export default function CategorySelectionPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getCategories();
        setCategories(data);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleStart = (categoryId) => {
    navigate(`/assessment/quiz/${categoryId}`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 animate-fade-in">
      {/* Stepper Progress */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold uppercase tracking-wider text-brand-navy/50">
        <span className="text-brand-blue font-bold flex items-center gap-1.5">
          <span className="h-5 w-5 rounded-full bg-brand-blue text-brand-white text-[10px] flex items-center justify-center font-bold">1</span>
          Select Category
        </span>
        <span className="hidden sm:inline text-brand-navy/25">———</span>
        <span className="flex items-center gap-1.5">
          <span className="h-5 w-5 rounded-full bg-brand-navy/10 text-brand-navy text-[10px] flex items-center justify-center font-bold">2</span>
          10-Question Quiz
        </span>
        <span className="hidden sm:inline text-brand-navy/25">———</span>
        <span className="flex items-center gap-1.5">
          <span className="h-5 w-5 rounded-full bg-brand-navy/10 text-brand-navy text-[10px] flex items-center justify-center font-bold">3</span>
          Rule Recommendation
        </span>
      </div>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-black tracking-tight">
          Choose Your Skill Assessment
        </h1>
        <p className="text-sm text-brand-navy/75 leading-relaxed">
          Select a skill track below to start your multiple-choice evaluation. Your resulting score automatically maps to our Beginner, Intermediate, or Advanced course curriculum.
        </p>
      </div>

      {/* Category Grid */}
      {loading ? (
        <div className="py-20 flex justify-center">
          <LoadingSpinner size="lg" text="Loading available assessment tracks..." />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const theme = THEME_MAP[cat.icon] || THEME_MAP.Code;
            return (
              <Card
                key={cat.id}
                hoverable
                className="p-6 flex flex-col justify-between border-brand-navy/15 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`h-12 w-12 rounded-xl ${theme.bg} flex items-center justify-center`}>
                      {ICON_MAP[cat.icon] || <HelpCircle size={28} className="text-brand-blue" />}
                    </div>
                    <Badge variant={theme.badgeVariant} size="sm">
                      {theme.tag}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-brand-black group-hover:text-brand-blue transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-brand-navy/70 mt-2 leading-relaxed line-clamp-3">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-brand-navy/10 flex items-center justify-between text-xs text-brand-navy/70">
                    <span className="flex items-center gap-1.5 font-medium">
                      <HelpCircle size={14} className="text-brand-navy/45" />
                      10 Questions
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock size={14} className="text-brand-navy/45" />
                      ~10 Minutes
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    onClick={() => handleStart(cat.id)}
                    fullWidth
                    iconRight={<ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                  >
                    START ASSESSMENT
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Explanation Banner */}
      <div className="p-4 sm:p-5 rounded-xl bg-brand-white border border-brand-navy/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-navy/75">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-brand-blue/12 text-brand-blue flex items-center justify-center shrink-0">
            <Sparkles size={16} />
          </div>
          <div>
            <strong className="text-brand-black block font-semibold">How is your score evaluated?</strong>
            <span>0–40% indicates Beginner, 41–75% Intermediate, and 76–100% Advanced proficiency.</span>
          </div>
        </div>
        <Badge variant="default" size="sm" className="shrink-0">
          Automated Rules
        </Badge>
      </div>
    </div>
  );
}
