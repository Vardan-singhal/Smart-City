import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../app/store';
import { FaHome, FaUser, FaCog, FaSignOutAlt, FaMap, FaBell, FaChartBar, FaUsers, FaFileAlt } from 'react-icons/fa';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const menuItems = {
    citizen: [
      { path: '/citizen/dashboard', label: 'Dashboard', icon: FaHome },
      { path: '/citizen/issues', label: 'My Issues', icon: FaUser },
      { path: '/citizen/notifications', label: 'Notifications', icon: FaBell },
      { path: '/citizen/profile', label: 'Profile', icon: FaUser },
      { path: '/citizen/settings', label: 'Settings', icon: FaCog },
    ],
    operator: [
      { path: '/operator/dashboard', label: 'Dashboard', icon: FaHome },
      { path: '/operator/issues', label: 'Issues', icon: FaUser },
      { path: '/operator/map', label: 'Map', icon: FaMap },
      { path: '/operator/notifications', label: 'Notifications', icon: FaBell },
    ],
    admin: [
      { path: '/admin/dashboard', label: 'Dashboard', icon: FaHome },
      { path: '/admin/users', label: 'Users', icon: FaUsers },
      { path: '/admin/issues', label: 'Issues', icon: FaUser },
      { path: '/admin/zones', label: 'Zones', icon: FaMap },
      { path: '/admin/reports', label: 'Reports', icon: FaFileAlt },
      { path: '/admin/settings', label: 'Settings', icon: FaCog },
    ],
    analyst: [
      { path: '/analyst/dashboard', label: 'Dashboard', icon: FaHome },
      { path: '/analyst/analytics', label: 'Analytics', icon: FaChartBar },
      { path: '/analyst/reports', label: 'Reports', icon: FaFileAlt },
    ],
  };

  const items = menuItems[user?.role] || [];

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h5>Locoverse</h5>
        </div>
        <ul className="sidebar-menu">
          {items.map((item) => (
            <li key={item.path} className="sidebar-item">
              <Link
                to={item.path}
                className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={onClose}
              >
                <item.icon className="me-2" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;
