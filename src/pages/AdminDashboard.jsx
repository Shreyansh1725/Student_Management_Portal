import { Users, GraduationCap, BookOpen, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { students, staff, courses } = useAppContext();
  const stats = [
    { title: 'Total Students', value: students.length.toString(), icon: <GraduationCap size={24} />, color: 'blue' },
    { title: 'Total Staff', value: staff.length.toString(), icon: <Users size={24} />, color: 'purple' },
    { title: 'Total Courses', value: courses.length.toString(), icon: <BookOpen size={24} />, color: 'green' },
    { title: 'Pending Actions', value: '12', icon: <Clock size={24} />, color: 'orange' },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p className="welcome-text">Welcome back, Administrator. Here's an overview of the system today.</p>
      </div>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className={`stat-card ${stat.color}`} key={index}>
            <div className="stat-content">
              <span className="stat-title">{stat.title}</span>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
            <div className={`stat-icon-wrapper bg-${stat.color}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>
      
      <div className="dashboard-widgets">
        <div className="widget-card charts-widget">
          <div className="widget-header">
            <h3>Student Enrollment Overview</h3>
          </div>
          <div className="widget-body">
            <div className="placeholder-chart">
               <div className="bar" style={{height: '60%'}}></div>
               <div className="bar" style={{height: '80%'}}></div>
               <div className="bar" style={{height: '50%'}}></div>
               <div className="bar" style={{height: '90%'}}></div>
               <div className="bar" style={{height: '70%'}}></div>
               <div className="bar" style={{height: '100%'}}></div>
            </div>
          </div>
        </div>
        
        <div className="widget-card activity-widget">
          <div className="widget-header">
            <h3>Recent Activity</h3>
          </div>
          <div className="widget-body">
             <ul className="activity-list">
                <li>
                  <div className="activity-dot bg-blue"></div>
                  <div className="activity-text">
                    <p>New student registered: <strong>John Doe</strong></p>
                    <span className="time">2 hours ago</span>
                  </div>
                </li>
                <li>
                  <div className="activity-dot bg-green"></div>
                  <div className="activity-text">
                    <p>Course added: <strong>Advanced Web Tech</strong></p>
                    <span className="time">5 hours ago</span>
                  </div>
                </li>
                <li>
                  <div className="activity-dot bg-purple"></div>
                  <div className="activity-text">
                    <p>Staff updated: <strong>Jane Smith</strong> profile changed</p>
                    <span className="time">1 day ago</span>
                  </div>
                </li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
