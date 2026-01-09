import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound = () => {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <div className="text-center">
        <h1 className="display-1 fw-bold text-primary mb-2">404</h1>

        <h2 className="mb-3 fw-semibold">
          Page Not Found
        </h2>

        <p className="text-muted mb-4">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link to="/citizen/dashboard">
          <Button>
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
