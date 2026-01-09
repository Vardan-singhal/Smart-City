import { Navigate } from 'react-router-dom';
import { useAuth } from '../../app/store';

const RoleGuard = ({ roles, children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }

  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/403" />;
  }

  return children;
};

export default RoleGuard;
