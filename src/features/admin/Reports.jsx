import { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import {
  FaDownload,
  FaFilePdf,
  FaFileExcel,
  FaCalendarAlt,
} from 'react-icons/fa';

const AdminReports = () => {
  const [reportType, setReportType] = useState('issues');
  const [dateRange, setDateRange] = useState('last30days');
  const [format, setFormat] = useState('pdf');

  const reportTypes = [
    { value: 'issues', label: 'Issues Report' },
    { value: 'users', label: 'Users Report' },
    { value: 'performance', label: 'Performance Report' },
    { value: 'zones', label: 'Zones Report' },
  ];

  const dateRanges = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last3months', label: 'Last 3 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' },
  ];

  const formats = [
    { value: 'pdf', label: 'PDF', icon: <FaFilePdf aria-hidden="true" /> },
    { value: 'excel', label: 'Excel', icon: <FaFileExcel aria-hidden="true" /> },
  ];

  const generateReport = () => {
    alert(
      `Generating ${reportType} report in ${format.toUpperCase()} format for ${dateRange}`
    );
  };

  return (
    <MainLayout>
      <div className="reports-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">Reports & Analytics</h2>
        </div>

        <div className="row g-4">
          {/* Generate Report */}
          <div className="col-12 col-lg-8">
            <div className="card shadow-sm h-100">
              <div className="card-header">
                <h5 className="mb-0">Generate Report</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <Select
                      label="Report Type"
                      value={reportType}
                      onChange={setReportType}
                      options={reportTypes}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <Select
                      label="Date Range"
                      value={dateRange}
                      onChange={setDateRange}
                      options={dateRanges}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Export Format</label>
                    <div className="d-flex flex-wrap gap-3">
                      {formats.map((fmt) => (
                        <div key={fmt.value} className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="format"
                            id={fmt.value}
                            value={fmt.value}
                            checked={format === fmt.value}
                            onChange={(e) => setFormat(e.target.value)}
                            aria-label={`Select ${fmt.label} format`}
                          />
                          <label
                            className="form-check-label d-flex align-items-center gap-1"
                            htmlFor={fmt.value}
                          >
                            {fmt.icon}
                            {fmt.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <Button onClick={generateReport} aria-label="Generate report">
                    <FaDownload className="me-2" aria-hidden="true" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Side Panels */}
          <div className="col-12 col-lg-4">
            {/* Recent Reports */}
            <div className="card shadow-sm mb-3">
              <div className="card-header">
                <h5 className="mb-0">Recent Reports</h5>
              </div>
              <div className="card-body p-0">
                <div className="list-group list-group-flush">
                  <div className="list-group-item d-flex justify-content-between align-items-center">
                    Issues Report – Last 30 Days
                    <small className="text-muted">PDF</small>
                  </div>
                  <div className="list-group-item d-flex justify-content-between align-items-center">
                    Users Report – Last 7 Days
                    <small className="text-muted">Excel</small>
                  </div>
                  <div className="list-group-item d-flex justify-content-between align-items-center">
                    Performance Report – Q4 2023
                    <small className="text-muted">PDF</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Scheduled Reports */}
            <div className="card shadow-sm">
              <div className="card-header">
                <h5 className="mb-0">Scheduled Reports</h5>
              </div>
              <div className="card-body">
                <ScheduleItem label="Weekly Issues Summary" />
                <ScheduleItem label="Monthly Performance Report" />
                <ScheduleItem label="Quarterly Analytics" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

/* Small reusable helper */
const ScheduleItem = ({ label }) => (
  <div className="d-flex align-items-center mb-2">
    <FaCalendarAlt className="text-primary me-2" aria-hidden="true" />
    <span>{label}</span>
  </div>
);

export default AdminReports;
