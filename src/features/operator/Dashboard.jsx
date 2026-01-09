import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import {
  FaClipboardList,
  FaClock,
  FaCheck,
  FaExclamationTriangle,
  FaMap,
} from 'react-icons/fa';

const OperatorDashboard = () => {
  const { issues } = useIssues();
  const [stats, setStats] = useState({
    assigned: 0,
    pending: 0,
    completed: 0,
    urgent: 0,
  });

  useEffect(() => {
    const assignedIssues = issues.filter(
      (issue) => issue.assignedTo === 1 // Mock operator ID
    );

    setStats({
      assigned: assignedIssues.length,
      pending: assignedIssues.filter(
        (i) => i.status === 'pending'
      ).length,
      completed: assignedIssues.filter(
        (i) => i.status === 'resolved'
      ).length,
      urgent: assignedIssues.filter(
        (i) => i.priority === 'high'
      ).length,
    });
  }, [issues]);

  return (
    <MainLayout>
      <div className="dashboard container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-4">
          <h2 className="mb-0">Operator Dashboard</h2>

          <Link to="/operator/map">
            <Button>
              <FaMap className="me-2" />
              View Map
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              title="Assigned Issues"
              value={stats.assigned}
              icon={<FaClipboardList />}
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
              title="Completed"
              value={stats.completed}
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
                <h5 className="mb-0">
                  Recent Assignments
                </h5>
              </div>
              <div className="card-body">
                <p className="text-muted mb-0">
                  No recent assignments
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card h-100">
              <div className="card-header">
                <h5 className="mb-0">
                  Quick Actions
                </h5>
              </div>
              <div className="card-body d-flex flex-column flex-sm-row gap-2">
                <Link
                  to="/operator/issues"
                  className="btn btn-primary"
                >
                  View Issues
                </Link>
                <Link
                  to="/operator/map"
                  className="btn btn-outline-primary"
                >
                  View Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default OperatorDashboard;
