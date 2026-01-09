import { useEffect, useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import { useIssues } from '../../app/store';
import { FaMapMarkerAlt, FaEye } from 'react-icons/fa';

const OperatorMap = () => {
  const { issues } = useIssues();
  const [assignedIssues, setAssignedIssues] = useState([]);

  useEffect(() => {
    // Filter issues assigned to this operator
    const filtered = issues.filter(issue => issue.assignedTo === 1); // Mock operator ID
    setAssignedIssues(filtered);
  }, [issues]);

  return (
    <MainLayout>
      <div className="map-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Issue Map</h2>
        </div>

        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5>City Map</h5>
              </div>
              <div className="card-body">
                {/* Mock map placeholder */}
                <div
                  className="map-placeholder"
                  style={{
                    height: '500px',
                    backgroundColor: '#f8f9fa',
                    border: '2px dashed #dee2e6',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <FaMapMarkerAlt size={48} color="#6c757d" />
                    <p className="mt-3 text-muted">Interactive Map View</p>
                    <small className="text-muted">Map integration would go here</small>
                  </div>

                  {/* Mock issue markers */}
                  {assignedIssues.map((issue, index) => (
                    <div
                      key={issue.id}
                      style={{
                        position: 'absolute',
                        top: `${20 + (index * 15)}%`,
                        left: `${20 + (index * 20)}%`,
                        backgroundColor: issue.priority === 'high' ? '#dc3545' : '#ffc107',
                        color: 'white',
                        borderRadius: '50%',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        cursor: 'pointer',
                        border: '2px solid white',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                      }}
                      title={issue.title}
                    >
                      {index + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-header">
                <h5>Assigned Issues</h5>
              </div>
              <div className="card-body">
                {assignedIssues.length === 0 ? (
                  <p className="text-muted">No assigned issues</p>
                ) : (
                  <div className="issue-list">
                    {assignedIssues.map((issue) => (
                      <div key={issue.id} className="d-flex justify-content-between align-items-center mb-3 p-2 border rounded">
                        <div>
                          <h6 className="mb-1">{issue.title}</h6>
                          <small className="text-muted">{issue.location}</small>
                          <br />
                          <span className={`badge bg-${issue.priority === 'high' ? 'danger' : 'warning'} mt-1`}>
                            {issue.priority}
                          </span>
                        </div>
                        <Button size="sm" variant="outline-primary">
                          <FaEye />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default OperatorMap;
