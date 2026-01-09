import { useEffect, useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import StatCard from '../../components/ui/StatCard';
import { useIssues } from '../../app/store';
import {
  FaChartBar,
  FaChartPie,
  FaChartLine,
  FaUsers,
} from 'react-icons/fa';

const AnalystAnalytics = () => {
  const { issues } = useIssues();
  const [analytics, setAnalytics] = useState({
    totalIssues: 0,
    resolvedIssues: 0,
    pendingIssues: 0,
    avgResolutionTime: 0,
  });

  useEffect(() => {
    const total = issues.length;
    const resolved = issues.filter((i) => i.status === 'resolved').length;
    const pending = issues.filter((i) => i.status === 'pending').length;
    const avgTime =
      resolved > 0 ? Math.round(Math.random() * 7 + 1) : 0;

    setAnalytics({
      totalIssues: total,
      resolvedIssues: resolved,
      pendingIssues: pending,
      avgResolutionTime: avgTime,
    });
  }, [issues]);

  const {
    totalIssues,
    resolvedIssues,
    pendingIssues,
    avgResolutionTime,
  } = analytics;

  return (
    <MainLayout>
      <div className="analytics-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">Analytics Dashboard</h2>
        </div>

        {/* Stats */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Total Issues"
              value={totalIssues}
              icon={<FaChartBar aria-hidden="true" />}
              color="primary"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Resolved Issues"
              value={resolvedIssues}
              icon={<FaChartPie aria-hidden="true" />}
              color="success"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Pending Issues"
              value={pendingIssues}
              icon={<FaChartLine aria-hidden="true" />}
              color="warning"
            />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard
              title="Avg Resolution Time"
              value={`${avgResolutionTime} days`}
              icon={<FaUsers aria-hidden="true" />}
              color="info"
            />
          </div>
        </div>

        {/* Charts */}
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-header">
                <h5 className="mb-0">Issue Trends</h5>
              </div>
              <div className="card-body">
                <p className="text-muted">
                  Time-based issue trend visualization.
                </p>
                <ChartPlaceholder icon={<FaChartLine />} />
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-header">
                <h5 className="mb-0">Issue Categories</h5>
              </div>
              <div className="card-body">
                <p className="text-muted">
                  Distribution of issues by category.
                </p>
                <ChartPlaceholder icon={<FaChartPie />} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

/* Reusable chart placeholder */
const ChartPlaceholder = ({ icon }) => (
  <div
    className="d-flex align-items-center justify-content-center"
    style={{
      height: '200px',
      backgroundColor: '#f8f9fa',
      border: '2px dashed #dee2e6',
      borderRadius: '8px',
    }}
    aria-label="Chart placeholder"
  >
    <span className="text-muted fs-2">{icon}</span>
  </div>
);

export default AnalystAnalytics;
