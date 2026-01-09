import { useEffect, useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import {
  FaEye,
  FaClock,
  FaCheck,
  FaTimes,
  FaFilter,
} from 'react-icons/fa';

const AdminIssues = () => {
  const { issues, setIssues } = useIssues();
  const [filteredIssues, setFilteredIssues] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (issues.length === 0) {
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
          assignedTo: 1,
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
          reporterId: 2,
          assignedTo: 2,
        },
      ];
      setIssues(mockIssues);
    }
  }, [issues.length, setIssues]);

  useEffect(() => {
    setFilteredIssues(
      statusFilter === 'all'
        ? issues
        : issues.filter((issue) => issue.status === statusFilter)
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
      pending: <FaClock aria-hidden="true" />,
      'in-progress': <FaClock aria-hidden="true" />,
      resolved: <FaCheck aria-hidden="true" />,
      closed: <FaTimes aria-hidden="true" />,
    };
    return icons[status] || <FaClock aria-hidden="true" />;
  };

  return (
    <MainLayout>
      <div className="issues-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">All Issues Management</h2>
        </div>

        {/* Filters */}
        <div className="mb-3 d-flex flex-wrap gap-2 align-items-center">
          <select
            className="form-select w-auto"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter issues by status"
          >
            <option value="all">All Issues</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <Button variant="outline-secondary" aria-label="Open advanced filters">
            <FaFilter className="me-2" aria-hidden="true" />
            Advanced Filters
          </Button>
        </div>

        {/* Issues Table */}
        <div className="card shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-striped align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Location</th>
                    <th>Reporter</th>
                    <th>Assigned To</th>
                    <th>Created</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredIssues.length === 0 ? (
                    <tr>
                      <td colSpan="10" className="text-center py-4 text-muted">
                        No issues found for the selected filter.
                      </td>
                    </tr>
                  ) : (
                    filteredIssues.map((issue) => (
                      <tr key={issue.id}>
                        <td>{issue.id}</td>
                        <td>{issue.title}</td>
                        <td className="text-capitalize">{issue.type}</td>
                        <td>
                          <span
                            className={`badge bg-${getStatusBadge(issue.status)} d-inline-flex align-items-center gap-1`}
                          >
                            {getStatusIcon(issue.status)}
                            {issue.status}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge bg-${
                              issue.priority === 'high' ? 'danger' : 'warning'
                            }`}
                          >
                            {issue.priority}
                          </span>
                        </td>
                        <td>{issue.location}</td>
                        <td>User {issue.reporterId}</td>
                        <td>
                          {issue.assignedTo
                            ? `Operator ${issue.assignedTo}`
                            : 'Unassigned'}
                        </td>
                        <td>
                          {new Date(issue.createdAt).toLocaleDateString()}
                        </td>
                        <td className="text-center">
                          <Button
                            size="sm"
                            variant="outline-primary"
                            aria-label={`View issue ${issue.id}`}
                          >
                            <FaEye aria-hidden="true" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AdminIssues;
