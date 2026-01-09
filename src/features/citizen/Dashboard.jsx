import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import {
  FaPlus,
  FaClock,
  FaCheck,
  FaExclamationTriangle,
} from 'react-icons/fa';

const CitizenDashboard = () => {
  const { issues } = useIssues();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    urgent: 0,
  });

  useEffect(() => {
    const userIssues = issues.filter(
      (issue) => issue.reporterId === 1 // Mock user ID
    );

    setStats({
      total: userIssues.length,
      pending: userIssues.filter((i) => i.status === 'pending').length,
      resolved: userIssues.filter((i) => i.status === 'resolved').length,
      urgent: userIssues.filter((i) => i.priority === 'high').length,
    });
  }, [issues]);

  return (
    <MainLayout>
      <div className="dashboard container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">Citizen Dashboard</h2>

          <Link to="/citizen/issues/new">
            <Button>
              <FaPlus className="me-2" />
              Report New Issue
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              title="Total Issues"
              value={stats.total}
              icon={<FaExclamationTriangle />}
              color="primary"
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              title="Pending"
              value={stats.pending}
              icon={<FaClock />}
              color="warning"
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              title="Resolved"
              value={stats.resolved}
              icon={<FaCheck />}
              color="success"
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              title="Urgent"
              value={stats.urgent}
              icon={<FaExclamationTriangle />}
              color="danger"
            />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row g-3">
          <div className="col-12 col-lg-6">
            <div className="card h-100">
              <div className="card-header">
                <h5 className="mb-0">Recent Issues</h5>
              </div>
              <div className="card-body">
                <p className="text-muted mb-0">No recent issues</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card h-100">
              <div className="card-header">
                <h5 className="mb-0">Quick Actions</h5>
              </div>
              <div className="card-body d-flex flex-column flex-sm-row gap-2">
                <Link
                  to="/citizen/issues/new"
                  className="btn btn-primary"
                >
                  Report Issue
                </Link>

                <Link
                  to="/citizen/issues"
                  className="btn btn-outline-primary"
                >
                  View All Issues
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CitizenDashboard;
