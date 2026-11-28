import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getUserEnrollments, getUserCertificates } from '../../lib/api';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import {
  Mail,
  BookOpen,
  Award,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Edit2,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [enrollments, setEnrollments] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [customName, setCustomName] = useState(null);
  const [editName, setEditName] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    async function load() {
      const [enrs, certs] = await Promise.all([
        getUserEnrollments(user?.id),
        getUserCertificates(user?.id),
      ]);
      setEnrollments(enrs);
      setCertificates(certs);
    }
    load();
  }, [user]);

  const fullName = customName || profile?.full_name || user?.email?.split('@')[0] || 'Demo Student';
  const email = profile?.email || user?.email || 'student@skillpath.edu';
  const role = profile?.role || 'user';

  const handleStartEdit = () => {
    setEditName(fullName);
    setIsEditing(true);
    setSavedSuccess(false);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setCustomName(editName);
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fade-in">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
          User Account Profile
        </h1>
        <p className="text-brand-navy/75 text-xs sm:text-sm mt-1">
          Manage your personal information, credentials, and review your training history.
        </p>
      </div>

      {/* Profile Overview Card */}
      <Card className="p-5 sm:p-7 border-brand-navy/15 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-brand-navy to-brand-blue text-brand-white font-extrabold text-2xl sm:text-3xl flex items-center justify-center shrink-0 shadow-md">
              {fullName.charAt(0).toUpperCase()}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-brand-black">{fullName}</h2>
                <Badge variant={role === 'admin' ? 'secondary' : 'primary'} size="sm" className="capitalize">
                  {role === 'admin' ? 'Administrator' : 'Student'}
                </Badge>
                <span className="text-[11px] font-semibold text-brand-navy bg-brand-teal/15 border border-brand-teal/40 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-brand-teal" /> Active
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-brand-navy/75">
                <Mail size={14} className="text-brand-navy/45" />
                <span>{email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-brand-navy/65 pt-0.5">
                <Calendar size={13} />
                <span>Enrolled Member since Academic Year 2026</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 self-stretch sm:self-auto">
            {!isEditing ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleStartEdit}
                icon={<Edit2 size={14} />}
                className="w-full sm:w-auto"
              >
                Edit Profile
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(false)}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
            )}
          </div>
        </div>

        {/* Inline Edit Form */}
        {isEditing && (
          <form onSubmit={handleSaveProfile} className="mt-6 pt-6 border-t border-brand-navy/10 max-w-md space-y-4">
            <Input
              label="Full Name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              required
            />
            <Button type="submit" size="sm" icon={<Save size={14} />}>
              Save Changes
            </Button>
          </form>
        )}

        {savedSuccess && (
          <div className="mt-4 p-3 rounded-xl bg-brand-teal/15 border border-brand-teal/40 text-xs text-brand-navy font-medium flex items-center gap-2 animate-fade-in">
            <CheckCircle2 size={14} className="text-brand-teal" />
            <span>Profile details updated successfully!</span>
          </div>
        )}
      </Card>

      {/* Academic Activity Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-6 flex items-center justify-between border-brand-navy/15 hover:border-brand-blue/40 transition-colors">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-brand-navy/65 uppercase tracking-wider block">
              Enrolled Training Courses
            </span>
            <div className="text-2xl sm:text-3xl font-black text-brand-black">
              {enrollments.length}
            </div>
            <button
              onClick={() => navigate('/my-training')}
              className="text-xs text-brand-blue font-bold hover:underline inline-flex items-center gap-1 cursor-pointer pt-1"
            >
              <span>View all courses</span>
              <ArrowRight size={12} />
            </button>
          </div>
          <div className="p-3.5 bg-brand-blue/12 text-brand-blue rounded-2xl shrink-0">
            <BookOpen size={24} />
          </div>
        </Card>

        <Card className="p-6 flex items-center justify-between border-brand-navy/15 hover:border-brand-teal/50 transition-colors">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-brand-navy/65 uppercase tracking-wider block">
              Verified Certificates
            </span>
            <div className="text-2xl sm:text-3xl font-black text-brand-black">
              {certificates.length}
            </div>
            <button
              onClick={() => navigate('/certificates')}
              className="text-xs text-brand-teal font-bold hover:underline inline-flex items-center gap-1 cursor-pointer pt-1"
            >
              <span>View credentials</span>
              <ArrowRight size={12} />
            </button>
          </div>
          <div className="p-3.5 bg-brand-teal/15 text-brand-teal rounded-2xl shrink-0">
            <Award size={24} />
          </div>
        </Card>
      </div>

      {/* Account Security Information */}
      <Card className="p-6 border-brand-navy/15 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-blue/12 text-brand-blue shrink-0">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 className="font-bold text-brand-black text-sm sm:text-base">Security & Authentication</h3>
            <p className="text-xs text-brand-navy/65">Your account is secured via email authentication credentials</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-brand-navy/10 text-xs">
          <div className="p-3 rounded-xl bg-brand-gray border border-brand-navy/15">
            <span className="text-brand-navy/65 block mb-0.5">Authentication Provider</span>
            <span className="font-semibold text-brand-navy">Supabase Auth / Local Demo Session</span>
          </div>
          <div className="p-3 rounded-xl bg-brand-gray border border-brand-navy/15">
            <span className="text-brand-navy/65 block mb-0.5">Role Permission Level</span>
            <span className="font-semibold text-brand-navy capitalize">{role} Access</span>
          </div>
        </div>
      </Card>

      {/* Skill Assessment Shortcut Card */}
      <Card className="p-6 bg-gradient-to-r from-brand-blue/10 via-brand-white to-brand-gray border-brand-blue/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-brand-blue" />
            <h3 className="font-bold text-brand-black text-sm sm:text-base">
              Explore Another Skill Track?
            </h3>
          </div>
          <p className="text-xs text-brand-navy/75">
            Take a 10-question assessment in Web Development, Data Analysis, or UX/UI Design.
          </p>
        </div>
        <Button onClick={() => navigate('/assessment/category')} size="sm" className="shrink-0 w-full sm:w-auto">
          Start Assessment
        </Button>
      </Card>
    </div>
  );
}
