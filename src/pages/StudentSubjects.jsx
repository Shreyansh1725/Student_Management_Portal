import React from 'react';
import { useAppContext } from '../context/AppContext';
import { BookOpen } from 'lucide-react';

const StudentSubjects = () => {
  const { studentSubjects } = useAppContext();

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
      <div className="dashboard-header">
        <h1>Enrolled Subjects</h1>
        <p className="welcome-text">View all subjects and their assigned faculty.</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card indigo">
          <div className="stat-content">
            <span className="stat-title">Total Subjects</span>
            <h3 className="stat-value">{studentSubjects.length}</h3>
          </div>
          <div className="stat-icon-wrapper bg-indigo">
            <BookOpen size={24} />
          </div>
        </div>
      </div>

      <div className="widget-card">
        <div className="widget-body p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Subject Name</th>
                <th>Faculty</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {studentSubjects.map((subject, idx) => (
                <tr key={subject._id || subject.id}>
                  <td>{idx + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BookOpen size={15} style={{ color: '#6366f1' }} />
                      <strong>{subject.name}</strong>
                    </div>
                  </td>
                  <td>{subject.faculty}</td>
                  <td>
                    <span style={getStatusStyle(subject.status)}>
                      {subject.status}
                    </span>
                  </td>
                </tr>
              ))}
              {studentSubjects.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                    No subjects available yet. Please check back later.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentSubjects;
