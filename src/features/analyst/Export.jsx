import { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import {
  FaDownload,
  FaFileExcel,
  FaFileCsv,
  FaFilePdf,
  FaCalendarAlt,
} from 'react-icons/fa';

const AnalystExport = () => {
  const [exportType, setExportType] = useState('issues');
  const [dateRange, setDateRange] = useState('last30days');
  const [format, setFormat] = useState('excel');
  const [includeCharts, setIncludeCharts] = useState(true);

  const exportTypes = [
    { value: 'issues', label: 'Issues Data' },
    { value: 'users', label: 'Users Data' },
    { value: 'analytics', label: 'Analytics Report' },
    { value: 'performance', label: 'Performance Metrics' },
  ];

  const dateRanges = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last3months', label: 'Last 3 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' },
  ];

  const formats = [
    {
      value: 'excel',
      label: 'Excel',
      icon: <FaFileExcel aria-hidden="true" />,
      color: 'success',
    },
    {
      value: 'csv',
      label: 'CSV',
      icon: <FaFileCsv aria-hidden="true" />,
      color: 'primary',
    },
    {
      value: 'pdf',
      label: 'PDF',
      icon: <FaFilePdf aria-hidden="true" />,
      color: 'danger',
    },
  ];

  const exportData = () => {
    alert(
      `Exporting ${exportType} data in ${format.toUpperCase()} format for ${dateRange}`
    );
  };

  return (
    <MainLayout>
      <div className="export-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">Data Export</h2>
        </div>

        <div className="row g-4">
          {/* Export Configuration */}
          <div className="col-12 col-lg-8">
            <div className="card shadow-sm">
              <div className="card-header">
                <h5 className="mb-0">Export Configuration</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <Select
                      label="Data Type"
                      value={exportType}
                      onChange={setExportType}
                      options={exportTypes}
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
                            <span className={`text-${fmt.color}`}>
                              {fmt.icon}
                            </span>
                            {fmt.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label">Options</label>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="includeCharts"
                        checked={includeCharts}
                        onChange={(e) =>
                          setIncludeCharts(e.target.checked)
                        }
                      />
                      <label
                        className="form-check-label"
                        htmlFor="includeCharts"
                      >
                        Include Charts (PDF only)
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-4 d-flex flex-wrap gap-2">
                  <Button onClick={exportData}>
                    <FaDownload
                      className="me-2"
                      aria-hidden="true"
                    />
                    Export Data
                  </Button>
                  <Button variant="outline-secondary">
                    <FaCalendarAlt
                      className="me-2"
                      aria-hidden="true"
                    />
                    Schedule Export
                  </Button>
                </div>
              </div>
            </div>

            {/* Export History */}
            <div className="card shadow-sm mt-4">
              <div className="card-header">
                <h5 className="mb-0">Export History</h5>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-sm align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Format</th>
                        <th>Size</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>2024-01-15</td>
                        <td>Issues Data</td>
                        <td>Excel</td>
                        <td>2.3 MB</td>
                        <td>
                          <span className="badge bg-success">
                            Completed
                          </span>
                        </td>
                        <td>
                          <Button
                            size="sm"
                            variant="outline-primary"
                          >
                            Download
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>2024-01-14</td>
                        <td>Analytics Report</td>
                        <td>PDF</td>
                        <td>1.8 MB</td>
                        <td>
                          <span className="badge bg-success">
                            Completed
                          </span>
                        </td>
                        <td>
                          <Button
                            size="sm"
                            variant="outline-primary"
                          >
                            Download
                          </Button>
                        </td>
                      </tr>
                      <tr>
                        <td>2024-01-13</td>
                        <td>Users Data</td>
                        <td>CSV</td>
                        <td>456 KB</td>
                        <td>
                          <span className="badge bg-warning">
                            Processing
                          </span>
                        </td>
                        <td>
                          <Button
                            size="sm"
                            variant="outline-secondary"
                            disabled
                          >
                            Download
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-12 col-lg-4">
            {/* Quick Exports */}
            <div className="card shadow-sm mb-3">
              <div className="card-header">
                <h5 className="mb-0">Quick Exports</h5>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  <Button variant="outline-primary" size="sm">
                    <FaFileExcel
                      className="me-2"
                      aria-hidden="true"
                    />
                    Today&apos;s Issues
                  </Button>
                  <Button variant="outline-success" size="sm">
                    <FaFileCsv
                      className="me-2"
                      aria-hidden="true"
                    />
                    All Users
                  </Button>
                  <Button variant="outline-info" size="sm">
                    <FaFilePdf
                      className="me-2"
                      aria-hidden="true"
                    />
                    Monthly Report
                  </Button>
                </div>
              </div>
            </div>

            {/* Data Summary */}
            <div className="card shadow-sm">
              <div className="card-header">
                <h5 className="mb-0">Data Summary</h5>
              </div>
              <div className="card-body">
                <div className="row text-center mb-3">
                  <div className="col-6">
                    <h4 className="text-primary mb-0">1,234</h4>
                    <small className="text-muted">
                      Total Issues
                    </small>
                  </div>
                  <div className="col-6">
                    <h4 className="text-success mb-0">856</h4>
                    <small className="text-muted">
                      Active Users
                    </small>
                  </div>
                </div>
                <hr />
                <div className="row text-center">
                  <div className="col-6">
                    <h4 className="text-warning mb-0">23</h4>
                    <small className="text-muted">Zones</small>
                  </div>
                  <div className="col-6">
                    <h4 className="text-info mb-0">12</h4>
                    <small className="text-muted">
                      Operators
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AnalystExport;
