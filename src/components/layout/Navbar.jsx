import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES, APP_NAME, ROLES } from '../../utils/constants';
import {
  GraduationCap,
  ClipboardCheck,
  BookOpen,
  Award,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Shield,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

/**
 * Navbar — standard responsive navigation bar.
 * Strictly uses the SkillPath brand palette.
 */
export default function Navbar() {
  const { profile, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const navLinks = [
    { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: GraduationCap },
    { to: ROUTES.ASSESSMENT_CATEGORY, label: 'Assessment', icon: ClipboardCheck },
    { to: ROUTES.MY_TRAINING, label: 'My Training', icon: BookOpen },
    { to: ROUTES.MY_CERTIFICATES, label: 'Certificates', icon: Award },
  ];

  const isActive = (path) => {
    if (path === ROUTES.DASHBOARD) return location.pathname === ROUTES.DASHBOARD;
    if (path === ROUTES.ASSESSMENT_CATEGORY) return location.pathname.startsWith('/assessment');
    return location.pathname.startsWith(path);
  };

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'Student';
  const displayEmail = profile?.email || user?.email || 'student@skillpath.edu';
  const userInitial = displayName.charAt(0).toUpperCase();

  return (
    <nav className="sticky top-0 z-40 bg-brand-white border-b border-brand-navy/15 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to={ROUTES.DASHBOARD}
            className="flex items-center gap-2.5 text-brand-navy hover:text-brand-blue transition-colors"
          >
            <div className="h-9 w-9 rounded-lg bg-brand-navy text-brand-white flex items-center justify-center shadow-xs">
              <GraduationCap size={22} strokeWidth={2.4} />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-brand-black">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${active
                      ? 'bg-brand-blue/12 text-brand-navy font-semibold'
                      : 'text-brand-navy/75 hover:bg-brand-gray hover:text-brand-black'
                    }
                  `}
                >
                  <Icon size={16} className={active ? 'text-brand-blue' : 'text-brand-navy/45'} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Menu (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {profile?.role === ROLES.ADMIN && (
              <Link
                to={ROUTES.ADMIN_DASHBOARD}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-navy text-brand-white hover:bg-brand-black transition-colors"
              >
                <Shield size={14} className="text-brand-teal" />
                <span>Admin View</span>
              </Link>
            )}

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full border border-brand-navy/15 hover:border-brand-blue/40 bg-brand-gray hover:bg-brand-blue/8 transition-colors cursor-pointer"
              >
                <div className="h-7 w-7 rounded-full bg-brand-blue text-brand-white flex items-center justify-center font-bold text-xs">
                  {userInitial}
                </div>
                <span className="text-sm font-medium text-brand-black max-w-[120px] truncate">
                  {displayName}
                </span>
                <ChevronDown size={14} className={`text-brand-navy/50 transition-transform ${userDropdown ? 'rotate-180' : ''}`} />
              </button>

              {userDropdown && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-brand-white shadow-lg border border-brand-navy/15 py-1.5 z-50 animate-scale-in">
                  <div className="px-4 py-2 border-b border-brand-navy/10">
                    <p className="text-xs text-brand-navy/50">Signed in as</p>
                    <p className="text-sm font-bold text-brand-black truncate">{displayName}</p>
                    <p className="text-xs text-brand-navy/65 truncate">{displayEmail}</p>
                  </div>

                  <div className="py-1">
                    <Link
                      to={ROUTES.PROFILE}
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-brand-navy hover:bg-brand-gray hover:text-brand-black transition-colors"
                    >
                      <User size={16} className="text-brand-navy/50" />
                      <span>My Profile</span>
                    </Link>
                    <Link
                      to={ROUTES.MY_CERTIFICATES}
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-brand-navy hover:bg-brand-gray hover:text-brand-black transition-colors"
                    >
                      <Award size={16} className="text-brand-navy/50" />
                      <span>My Certificates</span>
                    </Link>
                  </div>

                  <div className="border-t border-brand-navy/10 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-brand-black hover:bg-brand-gray transition-colors cursor-pointer text-left"
                    >
                      <LogOut size={16} className="text-brand-navy" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-brand-navy hover:bg-brand-gray hover:text-brand-black transition-colors cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brand-navy/15 bg-brand-white animate-slide-down">
          <div className="px-4 py-3 border-b border-brand-navy/10 flex items-center gap-3 bg-brand-gray">
            <div className="h-9 w-9 rounded-full bg-brand-blue text-brand-white flex items-center justify-center font-bold text-sm">
              {userInitial}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-brand-black truncate">{displayName}</p>
              <p className="text-xs text-brand-navy/65 truncate">{displayEmail}</p>
            </div>
          </div>

          <div className="p-3 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${active
                      ? 'bg-brand-blue/12 text-brand-navy font-semibold'
                      : 'text-brand-navy/75 hover:bg-brand-gray hover:text-brand-black'
                    }
                  `}
                >
                  <Icon size={18} className={active ? 'text-brand-blue' : 'text-brand-navy/45'} />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="my-2 border-t border-brand-navy/10" />

            <Link
              to={ROUTES.PROFILE}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-brand-navy/75 hover:bg-brand-gray hover:text-brand-black"
            >
              <User size={18} className="text-brand-navy/45" />
              <span>User Profile</span>
            </Link>

            {profile?.role === ROLES.ADMIN && (
              <Link
                to={ROUTES.ADMIN_DASHBOARD}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold text-brand-white bg-brand-navy hover:bg-brand-black"
              >
                <Shield size={18} className="text-brand-teal" />
                <span>Switch to Admin Panel</span>
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-brand-black hover:bg-brand-gray text-left cursor-pointer"
            >
              <LogOut size={18} className="text-brand-navy" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
