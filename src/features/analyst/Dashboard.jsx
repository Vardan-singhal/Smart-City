import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import {
  FaChartLine,
  FaChartBar,
  FaFileAlt,
  FaDownload,
} from 'react-icons/fa';

const AnalystDashboard = () => {
  const [stats, setStats] = useState({
    totalReports: 0,
    dataPoints: 0,
    trends: 0,
    exports: 0,
  });

  useEffect(() => {
    setStats({
      totalReports: 25,
      dataPoints: 1250,
      trends: 8,
      exports: 15,
    });
  }, []);

  const { totalReports, dataPoints, trends, exports } = stats;

  return (
    <MainLayout>
      <div className="dashboard container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">Analyst Dashboard</h2>

          <Link to="/analyst/export">
            <Button aria-label="Export data">
              <FaDownload className="me-2" aria-hidden="true" />
              Export Data
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Total Reports"
              value={totalReports}
              icon={<FaFileAlt aria-hidden="true" />}
              color="primary"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Data Points"
              value={dataPoints}
              icon={<FaChartBar aria-hidden="true" />}
              color="info"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Active Trends"
              value={trends}
              icon={<FaChartLine aria-hidden="true" />}
              color="success"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Exports"
              value={exports}
              icon={<FaDownload aria-hidden="true" />}
              color="warning"
            />
          </div>
        </div>

        {/* Content */}
        <div className="row g-4">
          {/* Recent Reports */}
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-header">
                <h5 className="mb-0">Recent Reports</h5>
              </div>
              <div className="card-body">
                <p className="text-muted mb-0">
                  No recent reports available.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-header">
                <h5 className="mb-0">Quick Actions</h5>
              </div>
              <div className="card-body d-flex flex-wrap gap-2">
                <Link to="/analyst/analytics">
                  <Button variant="primary">
                    View Analytics
                  </Button>
                </Link>
                <Link to="/analyst/reports">
                  <Button variant="outline-primary">
                    Generate Report
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AnalystDashboard;
