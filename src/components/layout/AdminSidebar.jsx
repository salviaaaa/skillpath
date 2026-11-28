import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES, APP_NAME } from '../../utils/constants';
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  Users,
  LogOut,
  GraduationCap,
  ChevronLeft,
  X,
  ArrowLeftRight,
} from 'lucide-react';
import { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

/**
 * AdminSidebar — responsive side navigation for Admin panel.
 * Strictly uses the SkillPath brand palette.
 */
export default function AdminSidebar({
  mobileOpen = false,
  setMobileOpen = () => {},
  collapsed = false,
  setCollapsed = () => {},
}) {
  const { profile, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const navItems = [
    { to: ROUTES.ADMIN_DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { to: ROUTES.ADMIN_COURSES, label: 'Course Management', icon: BookOpen },
    { to: ROUTES.ADMIN_ASSESSMENT, label: 'Assessment Configuration', icon: ClipboardCheck },
    { to: ROUTES.ADMIN_ENROLLMENT, label: 'Enrollment Monitoring', icon: Users },
  ];

  const isActive = (path) => {
    if (path === ROUTES.ADMIN_DASHBOARD) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'Admin';

  const sidebarContent = (
    <div className="flex flex-col h-full bg-brand-navy text-brand-white select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-brand-white/15 shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="h-8 w-8 rounded-lg bg-brand-blue text-brand-white flex items-center justify-center shrink-0">
            <GraduationCap size={18} strokeWidth={2.4} />
          </div>
          {(!collapsed || mobileOpen) && (
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-bold text-base tracking-tight truncate text-brand-white">{APP_NAME}</span>
              <span className="text-[10px] font-bold bg-brand-teal text-brand-black px-1.5 py-0.5 rounded">
                ADMIN
              </span>
            </div>
          )}
        </div>

        <div>
          {mobileOpen ? (
            <button
              onClick={() => setMobileOpen(false)}
              className="md:hidden p-1.5 rounded-lg text-brand-white/70 hover:text-brand-white hover:bg-brand-white/10 transition-colors cursor-pointer"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          ) : (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:flex p-1.5 rounded-lg text-brand-white/70 hover:text-brand-white hover:bg-brand-white/10 transition-colors cursor-pointer"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <ChevronLeft size={18} className={`transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              title={collapsed && !mobileOpen ? item.label : undefined}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${active
                  ? 'bg-brand-blue text-brand-white font-semibold shadow-xs'
                  : 'text-brand-white/80 hover:bg-brand-white/10 hover:text-brand-white'
                }
              `}
            >
              <Icon size={18} className="shrink-0" />
              {(!collapsed || mobileOpen) && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}

        <div className="pt-3 border-t border-brand-white/15 mt-3">
          <Link
            to={ROUTES.DASHBOARD}
            onClick={() => setMobileOpen(false)}
            title={collapsed && !mobileOpen ? 'Switch to User View' : undefined}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-brand-white/75 hover:bg-brand-white/10 hover:text-brand-white transition-colors"
          >
            <ArrowLeftRight size={16} className="shrink-0 text-brand-teal" />
            {(!collapsed || mobileOpen) && <span>Switch to User View</span>}
          </Link>
        </div>
      </nav>

      {/* User profile & Logout */}
      <div className="p-3 border-t border-brand-white/15 shrink-0">
        {(!collapsed || mobileOpen) && (
          <div className="flex items-center gap-2.5 px-2 py-2 mb-2 rounded-lg bg-brand-black/25">
            <div className="h-7 w-7 rounded-md bg-brand-teal text-brand-black flex items-center justify-center text-xs font-bold shrink-0">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold truncate text-brand-white">{displayName}</p>
              <p className="text-[11px] text-brand-white/65 truncate">{profile?.email || user?.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setShowLogoutModal(true)}
          title={collapsed && !mobileOpen ? 'Sign Out' : undefined}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-brand-white/80 hover:bg-brand-black/40 hover:text-brand-white transition-colors cursor-pointer text-left"
        >
          <LogOut size={16} className="shrink-0" />
          {(!collapsed || mobileOpen) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`
          hidden md:block fixed top-0 left-0 h-screen z-40 transition-all duration-200
          ${collapsed ? 'w-16' : 'w-64'}
        `}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-brand-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-64 max-w-[80vw] h-full shadow-2xl animate-slide-right z-10">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Logout Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Sign Out Confirmation"
        size="sm"
      >
        <div className="text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-xl bg-brand-gray text-brand-navy flex items-center justify-center">
            <LogOut size={22} />
          </div>
          <div>
            <h3 className="font-bold text-brand-black text-base">Sign out of Admin Panel?</h3>
            <p className="text-xs text-brand-navy/65 mt-1">
              You will need to sign in again to access administrative tools.
            </p>
          </div>
          <div className="flex gap-2.5 justify-center pt-2">
            <Button variant="outline" size="sm" onClick={() => setShowLogoutModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleLogout}>
              Yes, Sign Out
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
