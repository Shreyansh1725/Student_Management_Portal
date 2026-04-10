import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { FileText, Clock, CheckCircle, XCircle, Plus, Send } from 'lucide-react';
import './StudentLeave.css';

const StudentLeave = () => {
  const { myLeaves, applyLeave, fetchMyLeaves } = useAppContext();

  const [form, setForm] = useState({ reason: '', fromDate: '', toDate: '' });
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null); // { type: 'success'|'error', message }
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchMyLeaves();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.reason.trim() || !form.fromDate || !form.toDate) {
      setAlert({ type: 'error', message: 'All fields are required.' });
      return;
    }
    if (new Date(form.fromDate) > new Date(form.toDate)) {
      setAlert({ type: 'error', message: 'From date cannot be after To date.' });
      return;
    }
    setSubmitting(true);
    const result = await applyLeave(form);
    setSubmitting(false);
    if (result.success) {
      setAlert({ type: 'success', message: 'Leave application submitted successfully!' });
      setForm({ reason: '', fromDate: '', toDate: '' });
      setShowForm(false);
    } else {
      setAlert({ type: 'error', message: result.message });
    }
    setTimeout(() => setAlert(null), 4000);
  };

  const statusConfig = {
    Pending:  { className: 'status-Pending', icon: <Clock size={14} /> },
    Approved: { className: 'status-Approved', icon: <CheckCircle size={14} /> },
    Rejected: { className: 'status-Rejected', icon: <XCircle size={14} /> },
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <div className="leave-container">
      {/* Page Header */}
      <div className="leave-header">
        <div>
          <h1 className="leave-title">Leave Applications</h1>
          <p className="leave-subtitle">Apply for leave and track your application status</p>
        </div>
        <button
          className="btn-apply"
          onClick={() => { setShowForm(!showForm); setAlert(null); }}
        >
          <Plus size={16} /> Apply for Leave
        </button>
      </div>

      {/* Alert */}
      {alert && (
        <div className={`leave-alert ${alert.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {alert.message}
        </div>
      )}

      {/* Apply Form */}
      {showForm && (
        <div className="leave-form-container">
          <h2 className="form-title">
            <FileText size={18} color="#6366f1" /> New Leave Request
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Reason for Leave</label>
              <textarea
                name="reason"
                className="form-input"
                placeholder="Describe the reason for your leave..."
                value={form.reason}
                onChange={handleChange}
                rows={3}
              />
            </div>
            <div className="form-grid">
              <div>
                <label className="form-label">From Date</label>
                <input type="date" className="form-input" name="fromDate" value={form.fromDate} onChange={handleChange} />
              </div>
              <div>
                <label className="form-label">To Date</label>
                <input type="date" className="form-input" name="toDate" value={form.toDate} onChange={handleChange} />
              </div>
            </div>
            <div className="form-actions">
              <button
                type="submit"
                className="btn-submit"
                disabled={submitting}
              >
                <Send size={15} /> {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Leave History Table */}
      <div className="history-container">
        <div className="history-header">
          <h2 className="history-title">My Leave History</h2>
        </div>
        {myLeaves.length === 0 ? (
          <div className="history-empty">
            <FileText size={40} />
            <p>No leave applications found.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="leave-table">
              <thead>
                <tr>
                  {['#', 'Reason', 'From', 'To', 'Days', 'Applied On', 'Status'].map(h => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myLeaves.map((leave, idx) => {
                  const days = Math.max(1, Math.round((new Date(leave.toDate) - new Date(leave.fromDate)) / (1000 * 60 * 60 * 24)) + 1);
                  const cfg = statusConfig[leave.status] || statusConfig.Pending;
                  return (
                    <tr key={leave._id}>
                      <td className="table-td">{idx + 1}</td>
                      <td className="table-td td-reason">{leave.reason}</td>
                      <td className="table-td">{formatDate(leave.fromDate)}</td>
                      <td className="table-td">{formatDate(leave.toDate)}</td>
                      <td className="table-td td-days">{days}</td>
                      <td className="table-td">{formatDate(leave.appliedOn)}</td>
                      <td className="table-td">
                        <span className={`status-badge ${cfg.className}`}>
                          {cfg.icon} {leave.status}
                        </span>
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

export default StudentLeave;
