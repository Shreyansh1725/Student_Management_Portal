import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, Trash2, BookOpen } from 'lucide-react';

const AdminSubjects = () => {
  const { studentSubjects, addSubject, deleteSubject } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', faculty: '', status: 'Good' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addSubject(formData);
    setFormData({ name: '', faculty: '', status: 'Good' });
    setShowForm(false);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Good':    return { backgroundColor: '#dcfce7', color: '#16a34a', padding: '3px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: '500' };
      case 'Average': return { backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '3px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: '500' };
      case 'Warning': return { backgroundColor: '#fef3c7', color: '#d97706', padding: '3px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: '500' };
      default:        return { backgroundColor: '#f1f5f9', color: '#64748b', padding: '3px 10px', borderRadius: '999px', fontSize: '13px', fontWeight: '500' };
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Manage Subjects</h1>
          <p className="welcome-text">Add and manage subjects visible to students.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Add Subject
        </button>
      </div>

      {showForm && (
        <div className="widget-card" style={{ marginBottom: '20px' }}>
          <div className="widget-body">
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Subject Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Data Structures"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                />
              </div>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Faculty Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prof. Sharma"
                  value={formData.faculty}
                  onChange={e => setFormData({ ...formData, faculty: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                />
              </div>
              <div style={{ flex: 1, minWidth: '160px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Status</label>
                <select
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0', background: '#fff' }}
                >
                  <option value="Good">Good</option>
                  <option value="Average">Average</option>
                  <option value="Warning">Warning</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ padding: '10px 20px', height: '42px' }}>Save</button>
            </form>
          </div>
        </div>
      )}

      <div className="widget-card">
        <div className="widget-body p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Subject Name</th>
                <th>Faculty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {studentSubjects.map((subject, idx) => (
                <tr key={subject._id || subject.id}>
                  <td>{idx + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BookOpen size={16} style={{ color: '#6366f1' }} />
                      <strong>{subject.name}</strong>
                    </div>
                  </td>
                  <td>{subject.faculty}</td>
                  <td>
                    <span style={getStatusStyle(subject.status)}>
                      {subject.status}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => deleteSubject(subject._id || subject.id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '5px' }}
                      title="Delete Subject"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {studentSubjects.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>No subjects added yet. Click "Add Subject" to get started.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminSubjects;
