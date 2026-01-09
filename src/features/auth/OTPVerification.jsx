import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { verifyOTP, requestOTP } from '../../services/auth.service';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { toast } from 'react-toastify';

const OTPVerification = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await verifyOTP(email, data.otp);
      toast.success('OTP verified successfully!');
      navigate('/reset-password', { state: { email } });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResendLoading(true);
    try {
      await requestOTP(email);
      toast.success('OTP sent again!');
      setTimer(60);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setResendLoading(false);
    }
  };

  /* ✅ Correct timer effect */
  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-10 col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center mb-3">Verify OTP</h2>

              <p className="text-center text-muted mb-4">
                Enter the 6-digit code sent to <strong>{email}</strong>
              </p>

              <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                  label="OTP"
                  type="text"
                  maxLength="6"
                  {...register('otp', {
                    required: 'OTP is required',
                    pattern: {
                      value: /^\d{6}$/,
                      message: 'OTP must be 6 digits',
                    },
                  })}
                  error={errors.otp?.message}
                />

                <Button
                  type="submit"
                  className="w-100 mt-2"
                  disabled={loading}
                >
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </Button>
              </form>

              <div className="text-center mt-3">
                {timer > 0 ? (
                  <p className="text-muted mb-0">
                    Resend OTP in <strong>{timer}s</strong>
                  </p>
                ) : (
                  <Button
                    variant="link"
                    onClick={handleResendOTP}
                    disabled={resendLoading}
                  >
                    {resendLoading ? 'Sending...' : 'Resend OTP'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
