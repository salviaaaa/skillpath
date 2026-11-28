import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { Menu } from 'lucide-react';
import { APP_NAME, ROUTES } from '../../utils/constants';

/**
 * AdminLayout — standard responsive layout for Admin pages.
 * Strictly uses the SkillPath brand palette.
 */
export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === ROUTES.ADMIN_DASHBOARD) return 'Dashboard';
    if (path.startsWith('/admin/courses')) return 'Course Management';
    if (path.startsWith('/admin/assessment')) return 'Assessment Configuration';
    if (path.startsWith('/admin/enrollment')) return 'Enrollment Monitoring';
    return 'Admin Panel';
  };

  return (
    <div className="min-h-screen bg-brand-gray text-brand-black flex flex-col">
      {/* Mobile Topbar */}
      <header className="md:hidden sticky top-0 z-30 bg-brand-navy text-brand-white h-16 px-4 flex items-center justify-between border-b border-brand-white/15 shadow-sm">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1.5 rounded-lg text-brand-white/80 hover:text-brand-white hover:bg-brand-white/10 transition-colors cursor-pointer"
            aria-label="Open sidebar"
          >
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm tracking-tight">{APP_NAME}</span>
            <span className="text-[10px] font-bold bg-brand-teal text-brand-black px-1.5 py-0.5 rounded">
              ADMIN
            </span>
          </div>
        </div>

        <span className="text-xs font-semibold text-brand-white/80 truncate max-w-[150px]">
          {getPageTitle()}
        </span>
      </header>

      {/* Admin Sidebar */}
      <AdminSidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Content Area */}
      <main
        className={`
          flex-1 transition-all duration-200
          ml-0 ${collapsed ? 'md:ml-16' : 'md:ml-64'}
        `}
      >
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
