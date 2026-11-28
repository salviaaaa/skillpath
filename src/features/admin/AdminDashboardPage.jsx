import { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getAdminDashboardStats } from '../../lib/api';
import { formatCurrency, PAYMENT_STATUS, ROUTES } from '../../utils/constants';
import {
  Users,
  ShieldCheck,
  BookOpen,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Plus,
  ClipboardCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await getAdminDashboardStats();
      setStats(data);
    }
    load();
  }, []);

  if (!stats) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" text="Loading dashboard metrics..." />
      </div>
    );
  }

  const statCards = [
    {
      label: 'Registered Students',
      value: (stats.total_users ?? 0).toLocaleString(),
      change: 'Role: user',
      icon: Users,
      color: 'text-brand-blue bg-brand-blue/12',
    },
    {
      label: 'Registered Admins',
      value: (stats.total_admins ?? 0).toLocaleString(),
      change: 'Role: admin',
      icon: ShieldCheck,
      color: 'text-brand-navy bg-brand-navy/10',
    },
    {
      label: 'Active Enrollments',
      value: (stats.total_enrollments ?? 0).toLocaleString(),
      change: 'Live enrollment records',
      icon: BookOpen,
      color: 'text-brand-teal bg-brand-teal/15',
    },
    {
      label: 'Tuition Revenue',
      value: formatCurrency(stats.total_revenue ?? 0),
      change: 'Academic simulation',
      icon: DollarSign,
      color: 'text-brand-navy bg-brand-navy/10',
      subtitle: '(Simulated)',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
            Admin Overview
          </h1>
          <p className="text-brand-navy/75 text-xs sm:text-sm mt-1">
            Real-time management metrics, curriculum enrollment records, and revenue tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to={ROUTES.ADMIN_COURSES}>
            <Button size="sm" icon={<Plus size={15} />}>
              Add Course
            </Button>
          </Link>
          <Link to={ROUTES.ADMIN_ASSESSMENT}>
            <Button variant="outline" size="sm" icon={<ClipboardCheck size={15} />}>
              Assessment Config
            </Button>
          </Link>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-6 border-brand-navy/15 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-navy/65 uppercase tracking-wider">
                  {stat.label}
                </span>
                <div className={`p-2.5 rounded-xl ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl sm:text-3xl font-black text-brand-black">{stat.value}</p>
                {stat.subtitle && (
                  <span className="text-xs text-brand-navy/50 font-medium">{stat.subtitle}</span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-brand-teal font-semibold pt-2 border-t border-brand-navy/10">
                <TrendingUp size={13} />
                <span>{stat.change}</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Enrollments Table Card */}
      <Card padded={false} className="border-brand-navy/15 shadow-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-brand-navy/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-brand-gray">
          <div>
            <h2 className="text-base font-bold text-brand-black">Recent Enrollments</h2>
            <p className="text-xs text-brand-navy/65">Latest student activity and checkout status</p>
          </div>
          <Link
            to={ROUTES.ADMIN_ENROLLMENT}
            className="text-xs font-bold text-brand-blue hover:text-brand-navy flex items-center gap-1 hover:underline"
          >
            <span>View All ({stats.total_enrollments ?? 0})</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Responsive Table for Desktop & Tablet */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead>
              <tr className="bg-brand-gray/70 border-b border-brand-navy/15 text-brand-navy/65 font-bold uppercase text-[11px] tracking-wider">
                <th className="px-5 sm:px-6 py-3.5">Student</th>
                <th className="px-5 sm:px-6 py-3.5">Training Program</th>
                <th className="px-5 sm:px-6 py-3.5">Date</th>
                <th className="px-5 sm:px-6 py-3.5">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-navy/10">
              {(stats.recent_enrollments || []).length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 sm:px-6 py-8 text-center text-brand-navy/60 text-xs sm:text-sm">
                    No student enrollments recorded yet.
                  </td>
                </tr>
              ) : (
                (stats.recent_enrollments || []).map((enrollment, idx) => (
                  <tr key={enrollment.id || idx} className="hover:bg-brand-gray/60 transition-colors">
                  <td className="px-5 sm:px-6 py-3.5 font-bold text-brand-black whitespace-nowrap">
                    {enrollment.user}
                  </td>
                  <td className="px-5 sm:px-6 py-3.5 text-brand-navy whitespace-nowrap font-medium">
                    {enrollment.course}
                  </td>
                  <td className="px-5 sm:px-6 py-3.5 text-brand-navy/65 text-xs whitespace-nowrap">
                    {enrollment.date}
                  </td>
                  <td className="px-5 sm:px-6 py-3.5 whitespace-nowrap">
                    <Badge
                      variant={
                        enrollment.status === PAYMENT_STATUS.COMPLETED
                          ? 'success'
                          : 'warning'
                      }
                      size="sm"
                      dot
                    >
                      {enrollment.status === PAYMENT_STATUS.COMPLETED
                        ? 'Completed'
                        : 'Pending'}
                    </Badge>
                  </td>
                </tr>
              ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
