import { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { FaFilePdf, FaFileExcel, FaDownload } from 'react-icons/fa';

const AnalystReports = () => {
  const [reportType, setReportType] = useState('issues');
  const [dateRange, setDateRange] = useState('30d');
  const [format, setFormat] = useState('pdf');

  const reportTypes = [
    { value: 'issues', label: 'Issues Report' },
    { value: 'performance', label: 'Performance Report' },
    { value: 'trends', label: 'Trends Report' },
    { value: 'zones', label: 'Zone Analysis' },
  ];

  const dateRanges = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' },
  ];

  const formats = [
    { value: 'pdf', label: 'PDF' },
    { value: 'excel', label: 'Excel' },
    { value: 'csv', label: 'CSV' },
  ];

  const handleGenerateReport = () => {
    alert(`Generating ${reportType} report in ${format} format for ${dateRange}`);
  };

  return (
    <MainLayout>
      <div className="reports-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
          <h2 className="mb-2 mb-md-0">Generate Reports</h2>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            {/* Report Config Card */}
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Report Configuration</h5>
              </div>

              <div className="card-body">
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <Select
                      label="Report Type"
                      options={reportTypes}
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <Select
                      label="Date Range"
                      options={dateRanges}
                      value={dateRange}
                      onChange={(e) => setDateRange(e.target.value)}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <Select
                      label="Format"
                      options={formats}
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <Input
                      label="Custom Filters"
                      placeholder="Optional filters"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 d-flex flex-column flex-sm-row gap-2">
                  <Button onClick={handleGenerateReport}>
                    <FaDownload className="me-2" />
                    Generate Report
                  </Button>

                  <Button variant="outline-secondary">
                    Preview
                  </Button>
                </div>
              </div>
            </div>

            {/* Recent Reports Card */}
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Recent Reports</h5>
              </div>

              <div className="card-body p-0">
                <div className="list-group list-group-flush">
                  <div className="list-group-item d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2">
                    <span>Issues Report - Last 30 Days</span>
                    <div className="d-flex gap-2">
                      <Button size="sm" variant="outline-primary">
                        <FaFilePdf />
                      </Button>
                      <Button size="sm" variant="outline-success">
                        <FaFileExcel />
                      </Button>
                    </div>
                  </div>

                  <div className="list-group-item d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2">
                    <span>Performance Report - Q1 2024</span>
                    <div className="d-flex gap-2">
                      <Button size="sm" variant="outline-primary">
                        <FaFilePdf />
                      </Button>
                      <Button size="sm" variant="outline-success">
                        <FaFileExcel />
                      </Button>
                    </div>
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

export default AnalystReports;
