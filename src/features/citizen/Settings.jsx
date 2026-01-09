import { useState } from 'react';
import { useForm } from 'react-hook-form';
import MainLayout from '../../components/layout/MainLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import { useAuth } from '../../app/store';
import { toast } from 'react-toastify';

const CitizenSettings = () => {
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      emailNotifications: user?.emailNotifications ?? true,
      smsNotifications: user?.smsNotifications ?? false,
      pushNotifications: user?.pushNotifications ?? true,
      theme: user?.theme || 'light',
      language: user?.language || 'en',
    },
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Mock API call
      await new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );
      toast.success('Settings updated successfully!');
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="container-fluid px-2 px-md-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <div className="card">
              <div className="card-header">
                <h4 className="mb-0">Settings</h4>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Notification Preferences */}
                  <h5 className="mb-3">
                    Notification Preferences
                  </h5>

                  <div className="mb-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="emailNotifications"
                        {...register(
                          'emailNotifications'
                        )}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="emailNotifications"
                      >
                        Email Notifications
                      </label>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="smsNotifications"
                        {...register(
                          'smsNotifications'
                        )}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="smsNotifications"
                      >
                        SMS Notifications
                      </label>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="pushNotifications"
                        {...register(
                          'pushNotifications'
                        )}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="pushNotifications"
                      >
                        Push Notifications
                      </label>
                    </div>
                  </div>

                  {/* Preferences */}
                  <h5 className="mb-3">
                    Preferences
                  </h5>

                  <Select
                    label="Theme"
                    {...register('theme')}
                    options={[
                      {
                        value: 'light',
                        label: 'Light',
                      },
                      {
                        value: 'dark',
                        label: 'Dark',
                      },
                      {
                        value: 'auto',
                        label: 'Auto',
                      },
                    ]}
                    error={errors.theme?.message}
                  />

                  <Select
                    label="Language"
                    {...register('language')}
                    options={[
                      {
                        value: 'en',
                        label: 'English',
                      },
                      {
                        value: 'hi',
                        label: 'Hindi',
                      },
                    ]}
                    error={errors.language?.message}
                  />

                  <Button
                    type="submit"
                    disabled={loading}
                  >
                    {loading
                      ? 'Updating...'
                      : 'Update Settings'}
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

export default CitizenSettings;
