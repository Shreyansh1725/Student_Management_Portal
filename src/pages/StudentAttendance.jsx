import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CalendarCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentAttendance = () => {
  const { loggedInStudent } = useAppContext();
  const navigate = useNavigate();

  if (!loggedInStudent) {
    return (
      <div className="dashboard-container" style={{ textAlign: 'center', paddingTop: '80px' }}>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>You are not logged in as a student.</p>
        <button className="btn btn-primary" onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  const attendance = loggedInStudent.attendance;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Attendance History</h1>
        <p className="welcome-text">Your personal attendance record, {loggedInStudent.name}.</p>
      </div>

      <div className="stats-grid">
        <div className={`stat-card ${attendance >= 75 ? 'green' : 'orange'}`}>
          <div className="stat-content">
            <span className="stat-title">Overall Attendance</span>
            <h3 className="stat-value">{attendance}%</h3>
          </div>
          <div className={`stat-icon-wrapper ${attendance >= 75 ? 'bg-green' : 'bg-orange'}`}>
            <CalendarCheck size={24} />
          </div>
        </div>
      </div>

      <div className="widget-card">
        <div className="widget-body p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th>Detail</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: '600', color: '#64748b' }}>Course</td>
                <td>{loggedInStudent.course?.trim()}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: '600', color: '#64748b' }}>Total Attendance</td>
                <td>
                  <div className="progress-bar-container" style={{ width: '150px', display: 'inline-block', marginRight: '10px' }}>
                    <div
                      className={`progress-bar bg-${attendance >= 80 ? 'green' : attendance >= 75 ? 'blue' : 'orange'}`}
                      style={{ width: `${attendance}%` }}
                    ></div>
                  </div>
                  <span>{attendance}%</span>
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: '600', color: '#64748b' }}>Eligibility Status</td>
                <td>
                  <span style={{ color: attendance >= 75 ? '#10b981' : '#f59e0b', fontWeight: '600' }}>
                    {attendance >= 75 ? '✓ Eligible for Exams' : '⚠ Attendance too low — minimum 75% required'}
                  </span>
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: '600', color: '#64748b' }}>Required for Eligibility</td>
                <td>75%</td>
              </tr>
              {attendance < 75 && (
                <tr>
                  <td style={{ fontWeight: '600', color: '#64748b' }}>Shortfall</td>
                  <td style={{ color: '#dc2626', fontWeight: '500' }}>{75 - attendance}% below minimum</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
