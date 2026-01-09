import MainLayout from '../components/layout/MainLayout';
import {
  FaQuestionCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa';

const Help = () => {
  return (
    <MainLayout>
      <div className="help-page py-4">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5 px-2">
            <h1 className="display-5 fw-bold">Help & Support</h1>
            <p className="lead text-muted">
              Get assistance with Locoverse Smart City Platform
            </p>
          </div>

          {/* Support Options */}
          <div className="row g-4 mb-5">
            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaQuestionCircle size={46} className="text-primary mb-3" />
                  <h5 className="card-title">Frequently Asked Questions</h5>
                  <p className="card-text text-muted">
                    Find answers to common questions about using the platform,
                    reporting issues, and accessing your dashboard.
                  </p>
                  <button className="btn btn-primary mt-2">View FAQs</button>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaEnvelope size={46} className="text-success mb-3" />
                  <h5 className="card-title">Contact Support</h5>
                  <p className="card-text text-muted">
                    Need personalized help? Our support team is here to assist you.
                    Send us a message and we’ll respond shortly.
                  </p>
                  <button className="btn btn-success mt-2">Contact Us</button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="row g-4 mb-5">
            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaPhone size={46} className="text-info mb-3" />
                  <h5 className="card-title">Phone Support</h5>
                  <p className="card-text text-muted">
                    For urgent issues, call our support hotline.
                    Available Monday to Friday, 9 AM – 6 PM.
                  </p>
                  <p className="fw-semibold mb-0">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center p-4">
                  <FaMapMarkerAlt size={46} className="text-warning mb-3" />
                  <h5 className="card-title">Visit Us</h5>
                  <p className="card-text text-muted">
                    Located in the heart of the city. Visit us for in-person support
                    or product consultations.
                  </p>
                  <p className="fw-semibold mb-0">
                    123 Smart City Blvd, Tech District
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Help Topics */}
          <div className="card shadow-sm mb-5">
            <div className="card-body p-4">
              <h4 className="text-center mb-4">Quick Help Topics</h4>

              <div className="row g-4">
                <div className="col-12 col-md-4">
                  <h6>🚨 Reporting Issues</h6>
                  <p className="text-muted">
                    Submit and track city issues through the platform.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>📱 Mobile Access</h6>
                  <p className="text-muted">
                    Accessing the platform on mobile devices and apps.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>🔐 Account Security</h6>
                  <p className="text-muted">
                    Manage passwords, login activity, and security settings.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>📊 Dashboard Overview</h6>
                  <p className="text-muted">
                    Learn about role-based dashboards and features.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>🔔 Notifications</h6>
                  <p className="text-muted">
                    Configure alerts and notification preferences.
                  </p>
                </div>

                <div className="col-12 col-md-4">
                  <h6>📈 Analytics & Reports</h6>
                  <p className="text-muted">
                    Access and understand analytics and reports.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-4">
            <h4 className="fw-semibold">Still Need Help?</h4>
            <p className="text-muted">
              Our support team is ready to assist you 24/7.
            </p>
            <button className="btn btn-outline-primary">
              Start Live Chat
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Help;
