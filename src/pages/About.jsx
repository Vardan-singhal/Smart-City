import MainLayout from '../components/layout/MainLayout';
import { FaCity, FaUsers, FaChartLine, FaMapMarkedAlt } from 'react-icons/fa';

const About = () => {
  return (
    <MainLayout>
      <div className="about-page py-4">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5 px-2">
            <h1 className="display-5 fw-bold">About Locoverse</h1>
            <p className="lead text-muted">
              Smart City Platform for Better Urban Living
            </p>
          </div>

          {/* Section 1 */}
          <div className="row g-4 mb-5">
            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaCity size={46} className="text-primary mb-3" />
                  <h5 className="card-title">Smart City Initiative</h5>
                  <p className="card-text text-muted">
                    Locoverse is a comprehensive platform designed to enhance urban living through
                    technology and citizen engagement. We connect residents, city officials, and
                    service providers to create a more efficient and responsive city environment.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaUsers size={46} className="text-success mb-3" />
                  <h5 className="card-title">Multi-Role Platform</h5>
                  <p className="card-text text-muted">
                    Our platform serves citizens, operators, administrators, and analysts with
                    role-specific dashboards and tools tailored to their responsibilities.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="row g-4 mb-5">
            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaMapMarkedAlt size={46} className="text-info mb-3" />
                  <h5 className="card-title">Interactive Mapping</h5>
                  <p className="card-text text-muted">
                    Real-time city mapping with issue tracking, zone management, and live updates.
                    Citizens can report issues directly on the map.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaChartLine size={46} className="text-warning mb-3" />
                  <h5 className="card-title">Data Analytics</h5>
                  <p className="card-text text-muted">
                    Track trends, generate reports, and make data-driven decisions to improve
                    city services and infrastructure.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="card shadow-sm mb-5">
            <div className="card-body p-4">
              <h4 className="text-center mb-4">Key Features</h4>

              <div className="row g-4">
                <div className="col-12 col-md-4">
                  <h6>🔧 Issue Management</h6>
                  <p className="text-muted">
                    Report, track, and resolve city issues with full lifecycle management.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>📊 Real-time Dashboards</h6>
                  <p className="text-muted">
                    Live statistics, alerts, and dynamic widgets for all user roles.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>🔔 Smart Notifications</h6>
                  <p className="text-muted">
                    Automated alerts and notifications for important updates.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>🎨 Responsive Design</h6>
                  <p className="text-muted">
                    Mobile-first design that works across all devices.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>🔒 Role-based Access</h6>
                  <p className="text-muted">
                    Secure permission-based access for different user roles.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>🌍 Multi-language Support</h6>
                  <p className="text-muted">
                    Internationalization support for multiple languages.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-4">
            <h6 className="fw-semibold">Version 1.0.0</h6>
            <p className="text-muted small">
              © 2024 Locoverse Smart City Platform. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default About;
