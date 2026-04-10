import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { FileText, Clock, CheckCircle, XCircle, Trash2, RefreshCw } from 'lucide-react';
import './AdminLeave.css';

const AdminLeave = () => {
  const { leaveApplications, fetchAllLeaves, updateLeaveStatus, deleteLeave } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('All');
  const [alert, setAlert] = useState(null);
  const [actionLoading, setActionLoading] = useState(null); // leave id being acted on

  useEffect(() => {
    handleRefresh();
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    await fetchAllLeaves();
    setLoading(false);
  };

  const handleStatusUpdate = async (id, status) => {
    setActionLoading(id + status);
    const result = await updateLeaveStatus(id, status);
    setActionLoading(null);
    if (result.success) {
      setAlert({ type: 'success', message: `Leave application ${status.toLowerCase()} successfully.` });
    } else {
      setAlert({ type: 'error', message: result.message });
    }
    setTimeout(() => setAlert(null), 3500);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this leave application?')) return;
    await deleteLeave(id);
    setAlert({ type: 'success', message: 'Leave application deleted.' });
    setTimeout(() => setAlert(null), 3000);
  };

  const statusConfig = {
    Pending:  { className: 'status-Pending', icon: <Clock size={14} /> },
    Approved: { className: 'status-Approved', icon: <CheckCircle size={14} /> },
    Rejected: { className: 'status-Rejected', icon: <XCircle size={14} /> },
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const filters = ['All', 'Pending', 'Approved', 'Rejected'];
  const filtered = filter === 'All' ? leaveApplications : leaveApplications.filter(l => l.status === filter);

  const counts = {
    All: leaveApplications.length,
    Pending: leaveApplications.filter(l => l.status === 'Pending').length,
    Approved: leaveApplications.filter(l => l.status === 'Approved').length,
    Rejected: leaveApplications.filter(l => l.status === 'Rejected').length,
  };

  return (
    <div className="admin-leave-container">
      {/* Header */}
      <div className="admin-header-row">
        <div>
          <h1 className="admin-title">Leave Applications</h1>
          <p className="admin-subtitle">Review and manage student leave requests</p>
        </div>
        <button className="btn-refresh" onClick={handleRefresh}>
          <RefreshCw size={15} className={loading ? 'spin' : ''} /> Refresh
        </button>
      </div>

      {/* Alert */}
      {alert && (
        <div className={`alert-container ${alert.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {alert.message}
        </div>
      )}

      {/* Stats Cards */}
      <div className="stats-grid">
        {[
          { label: 'Total', count: counts.All, color: '#6366f1', bg: '#ede9fe' },
          { label: 'Pending', count: counts.Pending, color: '#f59e0b', bg: '#fef3c7' },
          { label: 'Approved', count: counts.Approved, color: '#10b981', bg: '#d1fae5' },
          { label: 'Rejected', count: counts.Rejected, color: '#ef4444', bg: '#fee2e2' },
        ].map(card => (
          <div key={card.label} className="stat-card">
            <div className="stat-icon-wrapper" style={{ background: card.bg }}>
              <FileText size={20} color={card.color} />
            </div>
            <div>
              <div className="stat-count" style={{ color: card.color }}>{card.count}</div>
              <div className="stat-label">{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`btn-filter ${filter === f ? 'active' : ''}`}
          >
            {f} {counts[f] > 0 && <span className="filter-badge">{counts[f]}</span>}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="admin-table-container">
        {loading ? (
          <div className="table-loading">Loading leave applications...</div>
        ) : filtered.length === 0 ? (
          <div className="table-empty">
            <FileText size={40} />
            <p>No {filter !== 'All' ? filter.toLowerCase() : ''} applications found.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="leave-table">
              <thead>
                <tr>
                  {['#', 'Student', 'Reason', 'From', 'To', 'Days', 'Applied On', 'Status', 'Actions'].map(h => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((leave, idx) => {
                  const days = Math.max(1, Math.round((new Date(leave.toDate) - new Date(leave.fromDate)) / (1000 * 60 * 60 * 24)) + 1);
                  const cfg = statusConfig[leave.status] || statusConfig.Pending;
                  return (
                    <tr key={leave._id}>
                      <td className="table-td">{idx + 1}</td>
                      <td className="table-td td-student">{leave.studentName}</td>
                      <td className="table-td td-reason">{leave.reason}</td>
                      <td className="table-td td-nowrap">{formatDate(leave.fromDate)}</td>
                      <td className="table-td td-nowrap">{formatDate(leave.toDate)}</td>
                      <td className="table-td td-days">{days}</td>
                      <td className="table-td td-nowrap">{formatDate(leave.appliedOn)}</td>
                      <td className="table-td">
                        <span className={`badge ${cfg.className}`}>
                          {cfg.icon} {leave.status}
                        </span>
                      </td>
                      <td className="table-td td-nowrap">
                        <div className="action-buttons">
                          {leave.status !== 'Approved' && (
                            <button
                              onClick={() => handleStatusUpdate(leave._id, 'Approved')}
                              disabled={actionLoading === leave._id + 'Approved'}
                              className="btn-approve"
                            >
                              ✓ Approve
                            </button>
                          )}
                          {leave.status !== 'Rejected' && (
                            <button
                              onClick={() => handleStatusUpdate(leave._id, 'Rejected')}
                              disabled={actionLoading === leave._id + 'Rejected'}
                              className="btn-reject"
                            >
                              ✗ Reject
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(leave._id)}
                            className="btn-delete"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminLeave;
