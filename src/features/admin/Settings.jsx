import { useState } from 'react';
import { useForm } from 'react-hook-form';
import MainLayout from '../../components/layout/MainLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import { toast } from 'react-toastify';

const AdminSettings = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      siteName: 'Smart City Management System',
      contactEmail: 'admin@smartcity.com',
      supportPhone: '+1 (555) 123-4567',
      defaultLanguage: 'en',
      maintenanceMode: false,
      emailNotifications: true,
      smsNotifications: false,
      maxFileSize: '10',
      sessionTimeout: '60',
    },
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Admin settings updated successfully!');
    } catch (error) {
      toast.error('Failed to update admin settings');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    reset();
    toast.info('Settings reset to default values');
  };

  return (
    <MainLayout>
      <div className="admin-settings-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">System Settings</h2>
        </div>

        <div className="row g-4">
          {/* Settings Form */}
          <div className="col-12 col-lg-8">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              {/* General Settings */}
              <div className="card mb-4 shadow-sm">
                <div className="card-header">
                  <h5 className="mb-0">General Settings</h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <Input
                        label="Site Name"
                        {...register('siteName', {
                          required: 'Site name is required',
                        })}
                        error={errors.siteName?.message}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <Select
                        label="Default Language"
                        {...register('defaultLanguage')}
                        options={[
                          { value: 'en', label: 'English' },
                          { value: 'hi', label: 'Hindi' },
                        ]}
                        error={errors.defaultLanguage?.message}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <Input
                        label="Contact Email"
                        type="email"
                        {...register('contactEmail', {
                          required: 'Contact email is required',
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: 'Invalid email address',
                          },
                        })}
                        error={errors.contactEmail?.message}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <Input
                        label="Support Phone"
                        {...register('supportPhone')}
                        error={errors.supportPhone?.message}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* System Configuration */}
              <div className="card mb-4 shadow-sm">
                <div className="card-header">
                  <h5 className="mb-0">System Configuration</h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <Input
                        label="Max File Size (MB)"
                        type="number"
                        {...register('maxFileSize', {
                          required: 'Max file size is required',
                          min: { value: 1, message: 'Must be at least 1 MB' },
                        })}
                        error={errors.maxFileSize?.message}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <Input
                        label="Session Timeout (minutes)"
                        type="number"
                        {...register('sessionTimeout', {
                          required: 'Session timeout is required',
                          min: {
                            value: 5,
                            message: 'Must be at least 5 minutes',
                          },
                        })}
                        error={errors.sessionTimeout?.message}
                      />
                    </div>

                    <div className="col-12">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="maintenanceMode"
                          {...register('maintenanceMode')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="maintenanceMode"
                        >
                          Enable Maintenance Mode
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notification Settings */}
              <div className="card mb-4 shadow-sm">
                <div className="card-header">
                  <h5 className="mb-0">Notification Settings</h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="emailNotifications"
                          {...register('emailNotifications')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="emailNotifications"
                        >
                          Enable Email Notifications
                        </label>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="smsNotifications"
                          {...register('smsNotifications')}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="smsNotifications"
                        >
                          Enable SMS Notifications
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="d-flex flex-wrap gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Updating…' : 'Update Settings'}
                </Button>
                <Button
                  type="button"
                  variant="outline-secondary"
                  onClick={handleReset}
                >
                  Reset to Defaults
                </Button>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="col-12 col-lg-4">
            {/* System Info */}
            <div className="card shadow-sm mb-3">
              <div className="card-header">
                <h5 className="mb-0">System Information</h5>
              </div>
              <div className="card-body">
                <InfoItem label="Version" value="1.0.0" />
                <InfoItem label="Last Updated" value="2024-01-15" />
                <InfoItem label="Environment" value="Production" />
                <InfoItem label="Database" value="Connected" />
                <InfoItem label="Cache" value="Active" />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card shadow-sm">
              <div className="card-header">
                <h5 className="mb-0">Quick Actions</h5>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  <Button variant="outline-primary" size="sm">
                    Clear Cache
                  </Button>
                  <Button variant="outline-warning" size="sm">
                    Backup Database
                  </Button>
                  <Button variant="outline-info" size="sm">
                    View Logs
                  </Button>
                  <Button variant="outline-danger" size="sm">
                    Restart Services
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

/* Small helper for system info */
const InfoItem = ({ label, value }) => (
  <div className="mb-2">
    <strong>{label}:</strong> {value}
  </div>
);

export default AdminSettings;
