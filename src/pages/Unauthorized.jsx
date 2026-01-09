import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Unauthorized = () => {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <div className="text-center">
        <h1 className="display-1 fw-bold text-danger mb-2">403</h1>

        <h2 className="mb-3 fw-semibold">
          Access Denied
        </h2>

        <p className="text-muted mb-4">
          You don’t have permission to access this page.
        </p>

        <Link to="/login">
          <Button>
            Go to Login
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
