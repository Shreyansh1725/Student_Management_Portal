import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  CalendarCheck,
  LogOut,
  FileText
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './Sidebar.css';

const Sidebar = ({ role = 'admin', isOpen, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logoutUser } = useAppContext();

  const adminLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Staff', path: '/admin/staff', icon: <Users size={20} /> },
    { name: 'Students', path: '/admin/students', icon: <GraduationCap size={20} /> },
    { name: 'Courses', path: '/admin/courses', icon: <BookOpen size={20} /> },
    { name: 'Subjects', path: '/admin/subjects', icon: <BookOpen size={20} /> },
    { name: 'Attendance', path: '/admin/attendance', icon: <CalendarCheck size={20} /> },
    { name: 'Leave Applications', path: '/admin/leave', icon: <FileText size={20} /> },
  ];

  const studentLinks = [
    { name: 'Dashboard', path: '/student/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Attendance', path: '/student/attendance', icon: <CalendarCheck size={20} /> },
    { name: 'Subjects', path: '/student/subjects', icon: <BookOpen size={20} /> },
    { name: 'Apply Leave', path: '/student/leave', icon: <FileText size={20} /> },
  ];

  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <GraduationCap size={28} className="logo-icon" />
          <span className="logo-text">SMS Pro</span>
        </div>
        
        <div className="sidebar-user">
          <div className="user-avatar">
            {currentUser?.name ? currentUser.name.charAt(0) : (role === 'admin' ? 'A' : 'S')}
          </div>
          <div className="user-info">
            <span className="user-name">{currentUser?.name || (role === 'admin' ? 'Administrator' : 'Student Name')}</span>
            <span className="user-role">{currentUser?.role === 'admin' ? 'Super Admin' : 'Course: Computer Engineering'}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {links.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  onClick={() => window.innerWidth <= 768 && toggleSidebar()}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
            <li style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
               <button 
                  onClick={() => {
                    logoutUser();
                    navigate('/login');
                  }}
                  className="nav-link" 
                  style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', color: '#ef4444' }}
                >
                  <LogOut size={20} />
                  <span>Logout</span>
               </button>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
