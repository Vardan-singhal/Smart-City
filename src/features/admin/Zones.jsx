import { useEffect, useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaMapMarkerAlt,
} from 'react-icons/fa';

const AdminZones = () => {
  const [zones, setZones] = useState([]);

  useEffect(() => {
    const mockZones = [
      {
        id: 1,
        name: 'Downtown',
        description: 'Central business district',
        operatorCount: 5,
        issueCount: 23,
        status: 'active',
      },
      {
        id: 2,
        name: 'Residential North',
        description: 'Northern residential area',
        operatorCount: 3,
        issueCount: 15,
        status: 'active',
      },
      {
        id: 3,
        name: 'Industrial Zone',
        description: 'Manufacturing and industrial area',
        operatorCount: 4,
        issueCount: 8,
        status: 'active',
      },
    ];
    setZones(mockZones);
  }, []);

  return (
    <MainLayout>
      <div className="zones-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">Zone Management</h2>
          <Button aria-label="Add new zone">
            <FaPlus className="me-2" aria-hidden="true" />
            Add New Zone
          </Button>
        </div>

        {/* Zones Grid */}
        <div className="row g-4">
          {zones.length === 0 ? (
            <div className="col-12 text-center text-muted py-5">
              No zones available.
            </div>
          ) : (
            zones.map((zone) => (
              <div
                key={zone.id}
                className="col-12 col-sm-6 col-lg-4"
              >
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <FaMapMarkerAlt
                        className="text-primary me-2"
                        size={22}
                        aria-hidden="true"
                      />
                      <h5 className="card-title mb-0">
                        {zone.name}
                      </h5>
                    </div>

                    <p className="card-text text-muted">
                      {zone.description}
                    </p>

                    <div className="row text-center mt-3">
                      <div className="col-6 border-end">
                        <h6 className="text-primary mb-0">
                          {zone.operatorCount}
                        </h6>
                        <small className="text-muted">
                          Operators
                        </small>
                      </div>
                      <div className="col-6">
                        <h6 className="text-warning mb-0">
                          {zone.issueCount}
                        </h6>
                        <small className="text-muted">
                          Issues
                        </small>
                      </div>
                    </div>
                  </div>

                  <div className="card-footer bg-transparent">
                    <div className="d-flex justify-content-between align-items-center">
                      <span
                        className={`badge bg-${
                          zone.status === 'active'
                            ? 'success'
                            : 'secondary'
                        } text-capitalize`}
                      >
                        {zone.status}
                      </span>

                      <div
                        className="btn-group"
                        role="group"
                        aria-label="Zone actions"
                      >
                        <Button
                          size="sm"
                          variant="outline-primary"
                          aria-label={`Edit zone ${zone.name}`}
                        >
                          <FaEdit aria-hidden="true" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          aria-label={`Delete zone ${zone.name}`}
                        >
                          <FaTrash aria-hidden="true" />
                        </Button>
                      </div>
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

export default AdminZones;
