import { useState, useEffect } from 'react';
import { getAllEnrollments } from '../../lib/api';
import { formatCurrency, PAYMENT_STATUS } from '../../utils/constants';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Users, Eye, Search } from 'lucide-react';

export default function EnrollmentMonitoringPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState('all'); // 'all' | 'completed' | 'pending'
  const [selectedEnr, setSelectedEnr] = useState(null);
  const [search, setSearch] = useState('');

  const loadData = async () => {
    try {
      const data = await getAllEnrollments();
      setEnrollments(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = enrollments.filter((e) => {
    const student = e.users?.full_name || '';
    const invoice = e.invoice_number || '';
    const courseTitle = e.courses?.title || '';
    const matchesSearch =
      student.toLowerCase().includes(search.toLowerCase()) ||
      invoice.toLowerCase().includes(search.toLowerCase()) ||
      courseTitle.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;
    if (filterTab === 'all') return true;
    return e.payment_status === filterTab;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
          Enrollment Monitoring
        </h1>
        <p className="text-brand-navy/75 text-xs sm:text-sm mt-1">
          Audit student enrollment records, verify tuition transactions, and review completion progress.
        </p>
      </div>

      {/* Tabs & Search Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-brand-white border border-brand-navy/15 rounded-xl w-fit">
          {['all', 'completed', 'pending'].map((tab) => {
            const count = enrollments.filter((e) => (tab === 'all' ? true : e.payment_status === tab)).length;
            return (
              <button
                key={tab}
                onClick={() => setFilterTab(tab)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg capitalize transition-all cursor-pointer ${
                  filterTab === tab
                    ? 'bg-brand-navy text-brand-white shadow-sm'
                    : 'text-brand-navy/75 hover:text-brand-black'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-navy/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student, invoice, or course..."
            className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-xl border border-brand-navy/20 bg-brand-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue text-brand-black placeholder:text-brand-navy/40"
          />
        </div>
      </div>

      {/* Enrollments Table / Cards */}
      {loading ? (
        <div className="py-20 flex justify-center">
          <LoadingSpinner size="lg" text="Loading enrollment database..." />
        </div>
      ) : filtered.length === 0 ? (
        <Card className="text-center py-16 p-6 space-y-4 border-brand-navy/15">
          <Users className="mx-auto text-brand-navy/45" size={40} />
          <h3 className="text-base font-bold text-brand-black">No enrollment records found</h3>
          <p className="text-xs sm:text-sm text-brand-navy/65">No student enrollments match your current search query or filter.</p>
        </Card>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block bg-brand-white rounded-2xl border border-brand-navy/15 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-brand-gray text-brand-navy/70 font-bold uppercase text-[11px] tracking-wider border-b border-brand-navy/15">
                  <tr>
                    <th className="py-3.5 px-5">Student</th>
                    <th className="py-3.5 px-5">Program</th>
                    <th className="py-3.5 px-5">Enrollment Date</th>
                    <th className="py-3.5 px-5">Payment Status</th>
                    <th className="py-3.5 px-5">Amount</th>
                    <th className="py-3.5 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-navy/10">
                  {filtered.map((enr) => (
                    <tr key={enr.id} className="hover:bg-brand-gray/60 transition-colors">
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="font-bold text-brand-black">
                          {enr.users?.full_name || 'Student (User 1)'}
                        </div>
                        <div className="text-[11px] text-brand-navy/60 font-mono">
                          {enr.invoice_number || enr.id.substring(0, 8)}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-brand-navy whitespace-nowrap font-medium">
                        {enr.courses?.title || 'Web Development'}
                      </td>
                      <td className="py-3.5 px-5 text-brand-navy/65 text-xs whitespace-nowrap">
                        {new Date(enr.enrollment_date).toLocaleDateString('en-MY', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <Badge
                          variant={enr.payment_status === PAYMENT_STATUS.COMPLETED ? 'success' : 'warning'}
                          size="sm"
                          dot
                        >
                          {enr.payment_status}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-5 font-bold text-brand-black whitespace-nowrap">
                        {formatCurrency(enr.amount_paid || 350)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedEnr(enr)}
                          icon={<Eye size={14} />}
                        >
                          Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Stacked Card View for Phones */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filtered.map((enr) => (
              <Card key={enr.id} className="p-5 space-y-3 border-brand-navy/15">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-brand-black text-base">
                      {enr.users?.full_name || 'Student'}
                    </h3>
                    <p className="text-xs text-brand-blue font-medium">
                      {enr.courses?.title || 'Program'}
                    </p>
                  </div>
                  <Badge
                    variant={enr.payment_status === PAYMENT_STATUS.COMPLETED ? 'success' : 'warning'}
                    size="sm"
                    dot
                  >
                    {enr.payment_status}
                  </Badge>
                </div>

                <div className="pt-2 border-t border-brand-navy/10 flex items-center justify-between text-xs text-brand-navy/75">
                  <span className="font-mono text-brand-navy/60">
                    {enr.invoice_number || enr.id.substring(0, 8)}
                  </span>
                  <span className="font-bold text-brand-black text-sm">
                    {formatCurrency(enr.amount_paid || 350)}
                  </span>
                </div>

                <div className="pt-2 flex justify-end border-t border-brand-navy/10">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => setSelectedEnr(enr)}
                    icon={<Eye size={14} />}
                  >
                    View Enrollment Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Enrollment Detail Modal */}
      <Modal
        isOpen={!!selectedEnr}
        onClose={() => setSelectedEnr(null)}
        title="Enrollment Record"
        size="md"
      >
        {selectedEnr && (
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-4 bg-brand-gray rounded-2xl space-y-3 border border-brand-navy/15">
              <div className="flex justify-between border-b border-brand-navy/15 pb-2">
                <span className="text-brand-navy/65">Invoice Number:</span>
                <span className="font-mono font-bold text-brand-black">
                  {selectedEnr.invoice_number || selectedEnr.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-navy/65">Student Name:</span>
                <span className="font-bold text-brand-black">
                  {selectedEnr.users?.full_name || 'Student (User 1)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-navy/65">Student Email:</span>
                <span className="text-brand-navy">
                  {selectedEnr.users?.email || 'student@example.com'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-navy/65">Training Program:</span>
                <span className="font-semibold text-brand-black text-right">
                  {selectedEnr.courses?.title || 'Web Development'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-navy/65">Enrollment Date:</span>
                <span className="text-brand-navy">
                  {new Date(selectedEnr.enrollment_date).toLocaleDateString('en-MY', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-brand-navy/65">Payment Status:</span>
                <Badge
                  variant={selectedEnr.payment_status === PAYMENT_STATUS.COMPLETED ? 'success' : 'warning'}
                  size="sm"
                  dot
                >
                  {selectedEnr.payment_status}
                </Badge>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-brand-navy/15">
                <span className="font-bold text-brand-black">Tuition Paid:</span>
                <span className="text-lg font-black text-brand-blue">
                  {formatCurrency(selectedEnr.amount_paid || 350)}
                </span>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <Button variant="outline" size="sm" onClick={() => setSelectedEnr(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
