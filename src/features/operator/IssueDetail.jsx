import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import {
  FaArrowLeft,
  FaClock,
  FaCheck,
  FaTimes,
  FaPlay,
  FaMapMarkerAlt,
} from 'react-icons/fa';

const OperatorIssueDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { issues, updateIssue } = useIssues();
  const [issue, setIssue] = useState(null);

  useEffect(() => {
    const foundIssue = issues.find(
      (i) => i.id === parseInt(id)
    );
    setIssue(foundIssue);
  }, [issues, id]);

  if (!issue) {
    return (
      <MainLayout>
        <div className="container-fluid px-3 py-5 text-center">
          <p className="mb-3">Issue not found</p>
          <Button
            onClick={() =>
              navigate('/operator/issues')
            }
          >
            Back to Issues
          </Button>
        </div>
      </MainLayout>
    );
  }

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
      'in-progress': <FaPlay />,
      resolved: <FaCheck />,
      closed: <FaTimes />,
    };
    return icons[status] || <FaClock />;
  };

  const handleStatusUpdate = (newStatus) => {
    updateIssue({ ...issue, status: newStatus });
    setIssue({ ...issue, status: newStatus });
  };

  return (
    <MainLayout>
      <div className="issue-detail container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-2 mb-4">
          <Button
            variant="outline-secondary"
            onClick={() =>
              navigate('/operator/issues')
            }
          >
            <FaArrowLeft className="me-1" />
            Back
          </Button>
          <h2 className="mb-0">Issue Details</h2>
        </div>

        <div className="row g-3">
          {/* Main Content */}
          <div className="col-12 col-lg-8">
            <div className="card h-100">
              <div className="card-header d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2">
                <h4 className="mb-0">
                  {issue.title}
                </h4>
                <span
                  className={`badge bg-${getStatusBadge(
                    issue.status
                  )} fs-6 d-flex align-items-center gap-1`}
                >
                  {getStatusIcon(issue.status)}
                  {issue.status}
                </span>
              </div>

              <div className="card-body">
                <p className="text-muted mb-3">
                  {issue.description}
                </p>

                <div className="row mb-3">
                  <div className="col-12 col-md-6 mb-2 mb-md-0">
                    <strong>Type:</strong>{' '}
                    {issue.type}
                  </div>
                  <div className="col-12 col-md-6">
                    <strong>Priority:</strong>{' '}
                    {issue.priority}
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-12 col-md-6 mb-2 mb-md-0">
                    <strong>Location:</strong>{' '}
                    <FaMapMarkerAlt className="me-1" />
                    {issue.location}
                  </div>
                  <div className="col-12 col-md-6">
                    <strong>Reported:</strong>{' '}
                    {new Date(
                      issue.createdAt
                    ).toLocaleDateString()}
                  </div>
                </div>

                {issue.images &&
                  issue.images.length > 0 && (
                    <div className="mb-3">
                      <strong>Images:</strong>
                      <div className="d-flex flex-wrap gap-2 mt-2">
                        {issue.images.map(
                          (image, index) => (
                            <img
                              key={index}
                              src={URL.createObjectURL(
                                image
                              )}
                              alt={`Issue ${
                                index + 1
                              }`}
                              className="img-thumbnail"
                              style={{
                                width: '120px',
                                height: '120px',
                                objectFit: 'cover',
                              }}
                            />
                          )
                        )}
                      </div>
                    </div>
                  )}

                {/* Actions */}
                <div className="mt-4">
                  <h5>Actions</h5>
                  <div className="d-flex flex-column flex-sm-row gap-2">
                    {issue.status ===
                      'pending' && (
                      <Button
                        onClick={() =>
                          handleStatusUpdate(
                            'in-progress'
                          )
                        }
                      >
                        <FaPlay className="me-1" />
                        Start Working
                      </Button>
                    )}

                    {issue.status ===
                      'in-progress' && (
                      <Button
                        variant="success"
                        onClick={() =>
                          handleStatusUpdate(
                            'resolved'
                          )
                        }
                      >
                        <FaCheck className="me-1" />
                        Mark as Resolved
                      </Button>
                    )}

                    {issue.status ===
                      'resolved' && (
                      <Button
                        variant="secondary"
                        onClick={() =>
                          handleStatusUpdate(
                            'closed'
                          )
                        }
                      >
                        <FaTimes className="me-1" />
                        Close Issue
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="col-12 col-lg-4">
            <div className="card h-100">
              <div className="card-header">
                <h5 className="mb-0">Timeline</h5>
              </div>
              <div className="card-body">
                <div className="timeline">
                  <div className="timeline-item mb-3">
                    <div className="timeline-marker bg-success"></div>
                    <div className="timeline-content">
                      <h6 className="mb-1">
                        Issue Reported
                      </h6>
                      <small className="text-muted">
                        {new Date(
                          issue.createdAt
                        ).toLocaleString()}
                      </small>
                    </div>
                  </div>

                  {issue.status !==
                    'pending' && (
                    <div className="timeline-item">
                      <div className="timeline-marker bg-info"></div>
                      <div className="timeline-content">
                        <h6 className="mb-1">
                          Status Updated
                        </h6>
                        <small className="text-muted">
                          Status changed to{' '}
                          {issue.status}
                        </small>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default OperatorIssueDetail;
