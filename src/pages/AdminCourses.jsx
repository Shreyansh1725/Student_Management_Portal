import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, Trash2, Edit } from 'lucide-react';

const AdminCourses = () => {
  const { courses, addCourse, deleteCourse } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', code: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addCourse(formData);
    setFormData({ name: '', code: '' });
    setShowForm(false);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Manage Courses</h1>
          <p className="welcome-text">View and manage academic courses in the system.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Add Course
        </button>
      </div>

      {showForm && (
        <div className="widget-card" style={{ marginBottom: '20px' }}>
          <div className="widget-body">
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Course Name</label>
                <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }} placeholder="e.g. Master of Business Administration" />
              </div>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Course Code</label>
                <input type="text" required value={formData.code} onChange={e => setFormData({ ...formData, code: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }} placeholder="e.g. MBA" />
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
                <th>Course ID</th>
                <th>Course Name</th>
                <th>Code</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course._id || course.id}>
                  <td>{(course._id || course.id).toString().substring(0, 5)}</td>
                  <td><strong>{course.name}</strong></td>
                  <td><span className="badge badge-success" style={{ backgroundColor: '#f1f5f9', color: '#475569' }}>{course.code}</span></td>
                  <td>
                    <button onClick={() => deleteCourse(course._id || course.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '5px' }} title="Delete Course">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {courses.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>No courses found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCourses;
