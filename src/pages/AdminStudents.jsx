import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, Trash2 } from 'lucide-react';

const AdminStudents = () => {
  const { students, addStudent, deleteStudent } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', course: '', password: '' });
  const [pwError, setPwError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const passwordRules = [
    { label: 'At least 8 characters',      test: (p) => p.length >= 8 },
    { label: 'At least one uppercase letter', test: (p) => /[A-Z]/.test(p) },
    { label: 'At least one number',         test: (p) => /[0-9]/.test(p) },
    { label: 'At least one special character (!@#$%^&*)', test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
  ];

  const isPasswordValid = (p) => !p || passwordRules.every(r => r.test(p));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password && !isPasswordValid(formData.password)) {
      setPwError('Password does not meet all requirements.');
      return;
    }
    setPwError('');
    setSubmitError('');
    setSubmitting(true);
    const result = await addStudent(formData);
    setSubmitting(false);
    if (result?.success) {
      setFormData({ name: '', email: '', course: '', password: '' });
      setShowForm(false);
    } else {
      setSubmitError(result?.message || 'Failed to add student.');
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Manage Students</h1>
          <p className="welcome-text">View and manage all students in the system.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Add Student
        </button>
      </div>

      {showForm && (
        <div className="widget-card" style={{ marginBottom: '20px' }}>
          <div className="widget-body">
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Name</label>
                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }} />
              </div>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Email</label>
                <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }} />
              </div>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Course</label>
                <input type="text" required value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }} />
              </div>
              <div style={{ flex: '1 1 100%' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Password</label>
                <input
                  type="text"
                  placeholder="Leave blank to use default: student123"
                  value={formData.password}
                  onChange={e => { setFormData({...formData, password: e.target.value}); setPwError(''); }}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: `1px solid ${formData.password && !isPasswordValid(formData.password) ? '#ef4444' : '#e2e8f0'}` }}
                />
                {/* Live password rules checklist */}
                {formData.password && (
                  <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {passwordRules.map((rule) => (
                      <span key={rule.label} style={{
                        fontSize: '12px', padding: '2px 8px', borderRadius: '999px',
                        backgroundColor: rule.test(formData.password) ? '#dcfce7' : '#fee2e2',
                        color: rule.test(formData.password) ? '#16a34a' : '#dc2626',
                      }}>
                        {rule.test(formData.password) ? '✓' : '✗'} {rule.label}
                      </span>
                    ))}
                  </div>
                )}
                {pwError && <p style={{ color: '#dc2626', fontSize: '13px', marginTop: '6px' }}>{pwError}</p>}
              </div>
              {submitError && (
                <div style={{ flex: '1 1 100%', color: '#dc2626', background: '#fee2e2', borderRadius: '6px', padding: '10px 14px', fontSize: '14px' }}>
                  ⚠️ {submitError}
                </div>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                style={{ padding: '10px 20px', height: '42px', alignSelf: 'flex-end' }}
                disabled={(formData.password !== '' && !isPasswordValid(formData.password)) || submitting}
              >{submitting ? 'Adding...' : 'Save'}</button>
            </form>
          </div>
        </div>
      )}

      <div className="widget-card">
        <div className="widget-body p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Attendance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, idx) => (
                <tr key={student._id || student.id}>
                  <td>{(student._id || student.id).toString().substring(0, 5)}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>
                    <div className="progress-bar-container" style={{ width: '100px', display: 'inline-block', marginRight: '10px' }}>
                      <div className="progress-bar bg-blue" style={{ width: `${student.attendance}%` }}></div>
                    </div>
                    <span>{student.attendance}%</span>
                  </td>
                  <td>
                    <button onClick={() => deleteStudent(student._id || student.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '5px' }} title="Delete Student">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>No students found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminStudents;
