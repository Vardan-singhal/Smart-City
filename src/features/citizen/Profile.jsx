import { useState } from 'react';
import { useForm } from 'react-hook-form';
import MainLayout from '../../components/layout/MainLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuth } from '../../app/store';
import { toast } from 'react-toastify';

const CitizenProfile = () => {
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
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
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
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
                <h4 className="mb-0">My Profile</h4>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    label="Full Name"
                    {...register('name', {
                      required: 'Name is required',
                    })}
                    error={errors.name?.message}
                  />

                  <Input
                    label="Email"
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                    })}
                    error={errors.email?.message}
                  />

                  <Input
                    label="Phone"
                    type="tel"
                    {...register('phone')}
                    error={errors.phone?.message}
                  />

                  <div className="mb-3">
                    <label className="form-label">
                      Address
                    </label>
                    <textarea
                      className="form-control"
                      rows="3"
                      {...register('address')}
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                  >
                    {loading
                      ? 'Updating...'
                      : 'Update Profile'}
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

export default CitizenProfile;
