import { useEffect, useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import {
  FaUsers,
  FaClipboardList,
  FaCheck,
  FaExclamationTriangle,
  FaCog,
} from 'react-icons/fa';

const AdminDashboard = () => {
  const { issues } = useIssues();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalIssues: 0,
    resolvedIssues: 0,
    pendingIssues: 0,
    activeOperators: 0,
  });

  useEffect(() => {
    setStats({
      totalUsers: 150, // Mock data
      totalIssues: issues.length,
      resolvedIssues: issues.filter((i) => i.status === 'resolved').length,
      pendingIssues: issues.filter((i) => i.status === 'pending').length,
      activeOperators: 12, // Mock data
    });
  }, [issues]);

  const {
    totalUsers,
    totalIssues,
    resolvedIssues,
    pendingIssues,
    activeOperators,
  } = stats;

  return (
    <MainLayout>
      <div className="dashboard container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">Admin Dashboard</h2>
          <Button aria-label="Open system settings">
            <FaCog className="me-2" aria-hidden="true" />
            System Settings
          </Button>
        </div>

        {/* Stats Section */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Total Users"
              value={totalUsers}
              icon={<FaUsers aria-hidden="true" />}
              color="primary"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Total Issues"
              value={totalIssues}
              icon={<FaClipboardList aria-hidden="true" />}
              color="info"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Resolved Issues"
              value={resolvedIssues}
              icon={<FaCheck aria-hidden="true" />}
              color="success"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Pending Issues"
              value={pendingIssues}
              icon={<FaExclamationTriangle aria-hidden="true" />}
              color="warning"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Active Operators"
              value={activeOperators}
              icon={<FaUsers aria-hidden="true" />}
              color="secondary"
            />
          </div>
        </div>

        {/* Activity & Status */}
        <div className="row g-4">
          {/* Recent Activity */}
          <div className="col-12 col-lg-6">
            <div className="card h-100 shadow-sm">
              <div className="card-header">
                <h5 className="mb-0">Recent Activity</h5>
              </div>
              <div className="card-body">
                <p className="text-muted mb-0">
                  Recent system activities will appear here once available.
                </p>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="col-12 col-lg-6">
            <div className="card h-100 shadow-sm">
              <div className="card-header">
                <h5 className="mb-0">System Status</h5>
              </div>
              <div className="card-body">
                <StatusItem label="Database" status="Online" type="success" />
                <StatusItem label="API Services" status="Online" type="success" />
                <StatusItem label="File Storage" status="Online" type="success" />
                <StatusItem label="Email Service" status="Maintenance" type="warning" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

/* Small helper component (kept local & simple) */
const StatusItem = ({ label, status, type }) => (
  <div className="d-flex justify-content-between align-items-center mb-2">
    <span>{label}</span>
    <span className={`badge bg-${type}`} aria-label={`${label} status`}>
      {status}
    </span>
  </div>
);

export default AdminDashboard;
