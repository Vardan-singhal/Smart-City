import { useEffect, useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import {
  FaUserPlus,
  FaEdit,
  FaTrash,
  FaEye,
} from 'react-icons/fa';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const mockUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        role: 'citizen',
        status: 'active',
        createdAt: '2024-01-01T00:00:00Z',
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'operator',
        status: 'active',
        createdAt: '2024-01-02T00:00:00Z',
      },
      {
        id: 3,
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin',
        status: 'active',
        createdAt: '2024-01-01T00:00:00Z',
      },
    ];
    setUsers(mockUsers);
  }, []);

  const getRoleBadge = (role) => {
    const badges = {
      citizen: 'primary',
      operator: 'info',
      admin: 'danger',
      analyst: 'secondary',
    };
    return badges[role] || 'secondary';
  };

  const getStatusBadge = (status) =>
    status === 'active' ? 'success' : 'secondary';

  return (
    <MainLayout>
      <div className="users-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-2">
          <h2 className="mb-0">User Management</h2>
          <Button aria-label="Add new user">
            <FaUserPlus className="me-2" aria-hidden="true" />
            Add New User
          </Button>
        </div>

        {/* Users Table */}
        <div className="card shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-striped align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-4 text-muted">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <span
                            className={`badge bg-${getRoleBadge(
                              user.role
                            )} text-capitalize`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge bg-${getStatusBadge(
                              user.status
                            )}`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td>
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="text-center">
                          <div
                            className="btn-group"
                            role="group"
                            aria-label="User actions"
                          >
                            <Button
                              size="sm"
                              variant="outline-primary"
                              aria-label={`View user ${user.name}`}
                            >
                              <FaEye aria-hidden="true" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline-secondary"
                              aria-label={`Edit user ${user.name}`}
                            >
                              <FaEdit aria-hidden="true" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline-danger"
                              aria-label={`Delete user ${user.name}`}
                            >
                              <FaTrash aria-hidden="true" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AdminUsers;
