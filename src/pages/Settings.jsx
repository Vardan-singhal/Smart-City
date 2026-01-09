import { useState } from 'react';
import { useForm } from 'react-hook-form';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import { useAuth } from '../app/store';
import { toast } from 'react-toastify';

const Settings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      emailNotifications: user?.emailNotifications ?? true,
      smsNotifications: user?.smsNotifications ?? false,
      pushNotifications: user?.pushNotifications ?? true,
      theme: user?.theme ?? 'light',
      language: user?.language ?? 'en',
      privacyMode: user?.privacyMode ?? false,
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Settings updated successfully!');
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-header">
                <h4 className="mb-0">Application Settings</h4>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Notifications */}
                  <h5 className="mb-3">Notification Preferences</h5>

                  {[
                    { id: 'emailNotifications', label: 'Email Notifications' },
                    { id: 'smsNotifications', label: 'SMS Notifications' },
                    { id: 'pushNotifications', label: 'Push Notifications' },
                  ].map(({ id, label }) => (
                    <div className="form-check mb-2" key={id}>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={id}
                        {...register(id)}
                      />
                      <label className="form-check-label" htmlFor={id}>
                        {label}
                      </label>
                    </div>
                  ))}

                  {/* Display */}
                  <h5 className="mb-3 mt-4">Display Settings</h5>

                  <Select
                    label="Theme"
                    {...register('theme')}
                    options={[
                      { value: 'light', label: 'Light' },
                      { value: 'dark', label: 'Dark' },
                      { value: 'auto', label: 'Auto (System)' },
                    ]}
                    error={errors.theme?.message}
                  />

                  <Select
                    label="Language"
                    {...register('language')}
                    options={[
                      { value: 'en', label: 'English' },
                      { value: 'hi', label: 'Hindi' },
                    ]}
                    error={errors.language?.message}
                  />

                  {/* Privacy */}
                  <h5 className="mb-3 mt-4">Privacy Settings</h5>

                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="privacyMode"
                      {...register('privacyMode')}
                    />
                    <label className="form-check-label" htmlFor="privacyMode">
                      Privacy Mode (Hide personal information from public views)
                    </label>
                  </div>

                  <Button type="submit" disabled={loading} className="w-100">
                    {loading ? 'Updating...' : 'Update Settings'}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Settings;
