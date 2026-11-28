import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUserCertificates } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Award, ArrowLeft, Printer, ShieldCheck } from 'lucide-react';

/**
 * CertificateViewPage — formal credential view with landscape print styling.
 * Strictly uses the SkillPath brand palette.
 */
export default function CertificateViewPage() {
  const { certificateId } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const certs = await getUserCertificates(user?.id);
        const match = certs.find((c) => c.id === certificateId) || certs[0];
        setCertificate(match);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [certificateId, user]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Rendering official digital credential..." />
      </div>
    );
  }

  if (!certificate) {
    return (
      <Card className="max-w-md mx-auto text-center py-12 p-6 space-y-4">
        <h2 className="text-xl font-bold text-brand-black">Certificate Not Found</h2>
        <Button onClick={() => navigate('/certificates')}>Back to Certificates</Button>
      </Card>
    );
  }

  const course = certificate.enrollments?.courses;
  const recipientName =
    profile?.full_name || certificate.enrollments?.users?.full_name || 'Academic Student';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in print:m-0 print:p-0">
      {/* Top action bar */}
      <div className="flex items-center justify-between no-print print:hidden">
        <button
          onClick={() => navigate('/certificates')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy/70 hover:text-brand-black transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to My Certificates
        </button>

        <Button onClick={() => window.print()} icon={<Printer size={16} />}>
          Print / Save PDF
        </Button>
      </div>

      {/* Official Certificate Canvas */}
      <div className="bg-brand-white border-8 border-double border-brand-navy p-6 sm:p-12 md:p-16 rounded-2xl shadow-xl relative overflow-hidden text-center space-y-6 sm:space-y-8">
        {/* Subtle Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] text-brand-navy">
          <Award size={460} />
        </div>

        {/* Certificate Header */}
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 text-brand-blue font-extrabold tracking-widest text-sm sm:text-base uppercase">
            <Award size={24} />
            <span>SkillPath Academy</span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-brand-navy tracking-tight">
            Certificate of Completion
          </h1>
          <p className="text-xs uppercase tracking-widest text-brand-navy/55 font-sans font-semibold">
            This is to officially certify that
          </p>
        </div>

        {/* Recipient Name */}
        <div className="py-2 relative z-10">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold text-brand-black border-b-2 border-brand-blue/40 inline-block px-6 sm:px-12 pb-2">
            {recipientName}
          </h2>
        </div>

        {/* Course Details */}
        <div className="max-w-xl mx-auto space-y-2 relative z-10">
          <p className="text-xs sm:text-sm text-brand-navy/75 leading-relaxed">
            has successfully fulfilled all curriculum requirements, practical assignments, and evaluated criteria for
          </p>
          <h3 className="text-lg sm:text-2xl font-bold text-brand-black font-sans">
            {course?.title || 'Advanced Web Development'}
          </h3>
          <div className="pt-1">
            <span className="inline-block text-xs font-semibold px-3 py-1 bg-brand-gray rounded-full text-brand-navy border border-brand-navy/15">
              Proficiency Track: {course?.target_level || 'Advanced'}
            </span>
          </div>
        </div>

        {/* Signatures & Seal */}
        <div className="pt-6 sm:pt-8 border-t border-brand-navy/15 grid grid-cols-1 sm:grid-cols-3 items-center gap-6 text-xs text-brand-navy/70 font-sans relative z-10">
          <div className="space-y-1">
            <span className="font-semibold text-brand-black block">
              {new Date(certificate.completion_date || certificate.issue_date || '2026-08-20').toLocaleDateString('en-MY', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="text-[11px] text-brand-navy/55 uppercase tracking-wider block">Date of Issue</span>
          </div>

          {/* Academic Seal */}
          <div className="flex flex-col items-center justify-center my-2 sm:my-0">
            <div className="h-16 w-16 rounded-full bg-brand-navy text-brand-teal flex items-center justify-center shadow-md border-2 border-brand-teal">
              <ShieldCheck size={28} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-brand-navy mt-1.5">
              Verified Academic Seal
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-mono font-bold text-brand-black block truncate">
              {certificate.certificate_number}
            </span>
            <span className="text-[11px] text-brand-navy/55 uppercase tracking-wider block">Credential ID</span>
          </div>
        </div>
      </div>
    </div>
  );
}
