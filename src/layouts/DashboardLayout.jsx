import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import './DashboardLayout.css';

const DashboardLayout = ({ role = 'admin' }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role={role} isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className={`main-wrapper ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <Header toggleSidebar={toggleSidebar} role={role} />
        
        <main className="main-content">
          <Outlet /> {/* Renders the matched child route */}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
