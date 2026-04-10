import { Menu, Search, Bell, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import './Header.css';

const Header = ({ toggleSidebar, role = 'admin' }) => {
  const { logoutUser, currentUser } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-left">
        <button
          className="menu-toggle"
          onClick={toggleSidebar}
          aria-label="Toggle Navigation"
        >
          <Menu size={24} />
        </button>

        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search students, staff, classes..." />
        </div>
      </div>

      <div className="header-right">
        <button className="icon-btn" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="profile-dropdown">
          <div className="profile-btn">
            <div className="profile-avatar">
              {role === 'admin' ? 'A' : 'S'}
            </div>
            <span className="profile-name">
              {currentUser?.name || (role === 'admin' ? 'Admin' : 'Student')}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          className="icon-btn"
          onClick={handleLogout}
          aria-label="Logout"
          title="Logout"
          style={{ color: '#ef4444' }}
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
