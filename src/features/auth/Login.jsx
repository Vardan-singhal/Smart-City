import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../app/store';
import { loginUser } from '../../services/auth.service';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { toast } from 'react-toastify';

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { login, setLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLocalLoading] = useState(false);

  const onSubmit = async (data) => {
    setLocalLoading(true);
    setLoading(true);

    try {
      // ✅ FIX: extract data from response
      const res = await loginUser(data.email, data.password);
      const user = res.data;

      login(user); // ✅ store correct user object
      toast.success('Login successful!');

      // ✅ role is now available
      switch (user.role) {
        case 'citizen':
          navigate('/citizen/dashboard');
          break;
        case 'operator':
          navigate('/operator/dashboard');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'analyst':
          navigate('/analyst/dashboard');
          break;
        default:
          navigate('/citizen/dashboard');
      }
    } catch (error) {
      toast.error(error?.message || 'Login failed');
    } finally {
      setLocalLoading(false);
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-10 col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center mb-4">Login to Locoverse</h2>

              <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                  label="Email"
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                  })}
                  error={errors.email?.message}
                />

                <Input
                  label="Password"
                  type="password"
                  {...register('password', {
                    required: 'Password is required',
                  })}
                  error={errors.password?.message}
                />

                <Button
                  type="submit"
                  className="w-100 mt-3"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Login'}
                </Button>
              </form>

              <div className="text-center mt-3">
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>

              <div className="text-center mt-2">
                <span>Don't have an account? </span>
                <Link to="/signup">Sign up</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
