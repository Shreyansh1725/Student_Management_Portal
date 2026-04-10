import { Calendar, FileText, CheckCircle, Clock, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const { loggedInStudent, studentSubjects } = useAppContext();
  const navigate = useNavigate();

  if (!loggedInStudent) {
    return (
      <div className="dashboard-container" style={{ textAlign: 'center', paddingTop: '80px' }}>
        <p style={{ color: '#64748b', marginBottom: '16px' }}>You are not logged in as a student.</p>
        <button className="btn btn-primary" onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  const summaries = [
    { title: 'Student Name', value: loggedInStudent.name, icon: <User size={24} />, color: 'blue' },
    { title: 'Course Enrolled', value: loggedInStudent.course?.trim(), icon: <FileText size={24} />, color: 'indigo' },
    { title: 'Attendance', value: `${loggedInStudent.attendance}%`, icon: <CheckCircle size={24} />, color: loggedInStudent.attendance >= 75 ? 'green' : 'orange' },
    { title: 'Status', value: loggedInStudent.attendance >= 75 ? 'Eligible' : 'At Risk', icon: <Clock size={24} />, color: loggedInStudent.attendance >= 75 ? 'green' : 'orange' },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Student Portal</h1>
        <p className="welcome-text">Welcome back, <strong>{loggedInStudent.name}</strong>. Here are your academic details.</p>
      </div>
      
      <div className="stats-grid">
        {summaries.map((stat, index) => (
          <div className={`stat-card ${stat.color}`} key={index}>
            <div className="stat-content">
              <span className="stat-title">{stat.title}</span>
              <h3 className="stat-value" style={{ fontSize: stat.title === 'Student Name' || stat.title === 'Course Enrolled' ? '16px' : undefined }}>
                {stat.value}
              </h3>
            </div>
            <div className={`stat-icon-wrapper bg-${stat.color}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="student-widgets">
        {/* Personal Details Card */}
        <div className="widget-card">
          <div className="widget-header">
            <h3>Personal Information</h3>
          </div>
          <div className="widget-body">
            <table className="data-table">
              <tbody>
                <tr>
                  <td style={{ fontWeight: '600', color: '#64748b', width: '160px' }}>Full Name</td>
                  <td>{loggedInStudent.name}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '600', color: '#64748b' }}>Email</td>
                  <td>{loggedInStudent.email}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '600', color: '#64748b' }}>Course</td>
                  <td>{loggedInStudent.course?.trim()}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '600', color: '#64748b' }}>Attendance</td>
                  <td>
                    <div className="progress-bar-container" style={{ width: '120px', display: 'inline-block', marginRight: '10px' }}>
                      <div className={`progress-bar ${loggedInStudent.attendance >= 75 ? 'bg-green' : 'bg-orange'}`} style={{ width: `${loggedInStudent.attendance}%` }}></div>
                    </div>
                    <span>{loggedInStudent.attendance}%</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '600', color: '#64748b' }}>Status</td>
                  <td>
                    <span style={{ color: loggedInStudent.attendance >= 75 ? '#10b981' : '#f59e0b', fontWeight: '600' }}>
                      {loggedInStudent.attendance >= 75 ? '✓ Eligible for Exams' : '⚠ Attendance Low'}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '600', color: '#64748b' }}>Student ID</td>
                  <td style={{ fontFamily: 'monospace', color: '#94a3b8', fontSize: '13px' }}>{loggedInStudent._id}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="widget-card notifications-widget">
          <div className="widget-header">
            <h3>Announcements</h3>
          </div>
          <div className="widget-body">
             <div className="announcement-item">
               <div className="announcement-icon bg-blue-light">
                 <FileText size={18} />
               </div>
               <div className="announcement-content">
                 <h4>Mid-Term Exams Schedule Published</h4>
                 <p>Check the academic calendar for detailed timing...</p>
                 <span className="time">2 Days ago</span>
               </div>
             </div>
             <div className="announcement-item">
               <div className="announcement-icon bg-orange-light">
                 <Calendar size={18} />
               </div>
               <div className="announcement-content">
                 <h4>Holiday Notice</h4>
                 <p>College will remain closed on Friday for state holiday...</p>
                 <span className="time">5 Days ago</span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
