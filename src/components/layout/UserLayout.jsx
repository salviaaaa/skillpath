import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { APP_NAME } from '../../utils/constants';
import { GraduationCap } from 'lucide-react';

/**
 * UserLayout — standard responsive layout for User pages.
 * Strictly uses the SkillPath brand palette.
 */
export default function UserLayout() {
  return (
    <div className="min-h-screen bg-brand-gray flex flex-col justify-between text-brand-black">
      <div>
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 animate-fade-in">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-brand-navy/15 bg-brand-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-navy/65">
          <div className="flex items-center gap-2">
            <GraduationCap size={16} className="text-brand-blue" />
            <span className="font-semibold text-brand-navy">{APP_NAME}</span>
            <span>— Skill Assessment & Training Enrollment System</span>
          </div>
          <div className="flex items-center gap-4 text-brand-navy/65">
            <span>Rule-Based Recommendation Engine</span>
            <span>•</span>
            <span>Academic Project</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
