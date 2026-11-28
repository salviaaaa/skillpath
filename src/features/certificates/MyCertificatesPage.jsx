import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserCertificates } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Award, ArrowRight } from 'lucide-react';

/**
 * MyCertificatesPage — gallery of earned credentials.
 * Strictly uses the SkillPath brand palette.
 */
export default function MyCertificatesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const certs = await getUserCertificates(user?.id);
        setCertificates(certs);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" text="Loading your official certificates..." />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
          My Academic Certificates
        </h1>
        <p className="text-brand-navy/70 text-sm mt-1">
          Official digital credentials awarded for fulfilling curriculum requirements on SkillPath.
        </p>
      </div>

      {certificates.length === 0 ? (
        <Card className="text-center py-16 p-6 space-y-4 border-brand-navy/15">
          <div className="h-16 w-16 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mx-auto">
            <Award size={36} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-brand-black">No certificates earned yet</h3>
            <p className="text-sm text-brand-navy/70 mt-1 max-w-sm mx-auto leading-relaxed">
              Complete 100% of all lessons within an enrolled training program to automatically generate your official credential.
            </p>
          </div>
          <Button onClick={() => navigate('/my-training')} iconRight={<ArrowRight size={15} />}>
            Go to My Training
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => {
            const course = cert.enrollments?.courses;
            return (
              <Card
                key={cert.id}
                hoverable
                className="p-6 flex flex-col justify-between border-brand-navy/15 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-xl bg-brand-blue/12 text-brand-blue flex items-center justify-center shadow-xs">
                      <Award size={24} />
                    </div>
                    <Badge variant="success" dot size="sm">
                      Verified Credential
                    </Badge>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-brand-blue uppercase tracking-wider block">
                      Certificate of Completion
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-brand-black mt-1 group-hover:text-brand-blue transition-colors">
                      {course?.title || 'Training Program'}
                    </h3>
                  </div>

                  <div className="space-y-2 text-xs text-brand-navy/70 pt-3 border-t border-brand-navy/10">
                    <div className="flex items-center justify-between">
                      <span className="text-brand-navy/55">Credential ID:</span>
                      <span className="font-mono font-bold text-brand-black">
                        {cert.certificate_number}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-brand-navy/55">Date Issued:</span>
                      <span className="text-brand-navy font-medium">
                        {new Date(cert.issue_date || '2026-08-20').toLocaleDateString('en-MY', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-brand-navy/10">
                  <Button
                    fullWidth
                    iconRight={<ArrowRight size={16} />}
                    onClick={() => navigate(`/certificates/${cert.id}`)}
                  >
                    VIEW CERTIFICATE
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
