import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import {
  FaPlus,
  FaEye,
  FaClock,
  FaCheck,
  FaTimes,
} from 'react-icons/fa';

const CitizenIssues = () => {
  const { issues, setIssues } = useIssues();
  const [filteredIssues, setFilteredIssues] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const mockIssues = [
      {
        id: 1,
        title: 'Pothole on Main Street',
        type: 'pothole',
        status: 'pending',
        priority: 'high',
        description: 'Large pothole causing traffic issues',
        location: 'Main Street, Downtown',
        createdAt: '2024-01-15T10:00:00Z',
        reporterId: 1,
      },
      {
        id: 2,
        title: 'Street Light Out',
        type: 'lighting',
        status: 'in-progress',
        priority: 'medium',
        description: 'Street light not working for 3 days',
        location: 'Elm Street, Residential Area',
        createdAt: '2024-01-14T15:30:00Z',
        reporterId: 1,
      },
    ];
    setIssues(mockIssues);
  }, [setIssues]);

  useEffect(() => {
    const userIssues = issues.filter(
      (issue) => issue.reporterId === 1 // Mock user ID
    );

    setFilteredIssues(
      statusFilter === 'all'
        ? userIssues
        : userIssues.filter(
            (issue) => issue.status === statusFilter
          )
    );
  }, [issues, statusFilter]);

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'warning',
      'in-progress': 'info',
      resolved: 'success',
      closed: 'secondary',
    };
    return badges[status] || 'secondary';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <FaClock />,
      'in-progress': <FaClock />,
      resolved: <FaCheck />,
      closed: <FaTimes />,
    };
    return icons[status] || <FaClock />;
  };

  return (
    <MainLayout>
      <div className="issues-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-4">
          <h2 className="mb-0">My Issues</h2>

          <Link to="/citizen/issues/new">
            <Button>
              <FaPlus className="me-2" />
              Report New Issue
            </Button>
          </Link>
        </div>

        {/* Filter */}
        <div className="mb-3">
          <select
            className="form-select w-100 w-md-auto"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Issues</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {/* Issues List */}
        <div className="issues-list">
          {filteredIssues.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted mb-0">No issues found</p>
            </div>
          ) : (
            filteredIssues.map((issue) => (
              <div key={issue.id} className="card mb-3">
                <div className="card-body">
                  <div className="d-flex flex-column flex-md-row justify-content-between gap-3">
                    {/* Left */}
                    <div className="flex-grow-1">
                      <h5 className="card-title">
                        {issue.title}
                      </h5>

                      <p className="card-text text-muted">
                        {issue.description}
                      </p>

                      <div className="d-flex flex-wrap gap-3 small">
                        <span>
                          <strong>Type:</strong> {issue.type}
                        </span>
                        <span>
                          <strong>Location:</strong>{' '}
                          {issue.location}
                        </span>
                        <span>
                          <strong>Priority:</strong>{' '}
                          {issue.priority}
                        </span>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="text-start text-md-end">
                      <span
                        className={`badge bg-${getStatusBadge(
                          issue.status
                        )} mb-2 d-inline-flex align-items-center gap-1`}
                      >
                        {getStatusIcon(issue.status)}
                        {issue.status}
                      </span>
                      <br />
                      <Link
                        to={`/citizen/issues/${issue.id}`}
                      >
                        <Button
                          size="sm"
                          variant="outline-primary"
                        >
                          <FaEye className="me-1" />
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default CitizenIssues;
