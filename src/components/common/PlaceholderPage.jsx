import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { ROUTES } from '../../utils/constants';

/**
 * PlaceholderPage — 404 / Not Found page.
 */
export default function PlaceholderPage({ title = 'Page Not Found', description }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4 py-12 bg-brand-gray">
      <Card className="text-center max-w-md p-8 sm:p-10 shadow-lg border-brand-navy/15">
        <div className="inline-flex p-4 rounded-2xl bg-brand-blue/10 text-brand-blue mb-4">
          <Compass size={36} />
        </div>
        <h1 className="text-2xl font-bold text-brand-black mb-2">{title}</h1>
        <p className="text-sm text-brand-navy/70 mb-6 leading-relaxed">
          {description || 'The page you are looking for does not exist or has been moved.'}
        </p>
        <Link to={ROUTES.DASHBOARD}>
          <Button icon={<ArrowLeft size={16} />} variant="primary" fullWidth>
            Back to Dashboard
          </Button>
        </Link>
      </Card>
    </div>
  );
}
