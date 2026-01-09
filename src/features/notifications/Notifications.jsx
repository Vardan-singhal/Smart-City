import { useEffect, useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import { useAuth } from '../../app/store';
import {
  FaBell,
  FaCheck,
  FaTimes,
  FaExclamationTriangle,
  FaInfo,
  FaCheckCircle,
} from 'react-icons/fa';

const Notifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const mockNotifications = [
      {
        id: 1,
        title: 'Issue Resolved',
        message:
          'Your pothole report on Main Street has been resolved.',
        type: 'success',
        read: false,
        createdAt: '2024-01-15T14:30:00Z',
        issueId: 1,
      },
      {
        id: 2,
        title: 'New Issue Assigned',
        message:
          'A new issue has been assigned to your zone.',
        type: 'info',
        read: false,
        createdAt: '2024-01-15T10:15:00Z',
        issueId: 2,
      },
      {
        id: 3,
        title: 'System Maintenance',
        message:
          'Scheduled maintenance will occur tonight from 2–4 AM.',
        type: 'warning',
        read: true,
        createdAt: '2024-01-14T16:45:00Z',
      },
      {
        id: 4,
        title: 'Profile Updated',
        message:
          'Your profile information has been successfully updated.',
        type: 'success',
        read: true,
        createdAt: '2024-01-14T09:20:00Z',
      },
    ];
    setNotifications(mockNotifications);
  }, []);

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (filter === 'all') return true;
      if (filter === 'unread')
        return !notification.read;
      if (filter === 'read')
        return notification.read;
      return notification.type === filter;
    }
  );

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((n) => ({
        ...n,
        read: true,
      }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(
      notifications.filter((n) => n.id !== id)
    );
  };

  const getNotificationIcon = (type) => {
    const icons = {
      success: (
        <FaCheckCircle className="text-success" />
      ),
      warning: (
        <FaExclamationTriangle className="text-warning" />
      ),
      info: <FaInfo className="text-info" />,
      error: <FaTimes className="text-danger" />,
    };
    return icons[type] || (
      <FaBell className="text-secondary" />
    );
  };

  return (
    <MainLayout>
      <div className="notifications-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-4">
          <h2 className="mb-0">Notifications</h2>

          <Button
            onClick={markAllAsRead}
            variant="outline-primary"
          >
            Mark All as Read
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-3">
          <div
            className="btn-group flex-wrap"
            role="group"
          >
            <input
              type="radio"
              className="btn-check"
              name="filter"
              id="all"
              checked={filter === 'all'}
              onChange={() => setFilter('all')}
            />
            <label
              className="btn btn-outline-secondary"
              htmlFor="all"
            >
              All
            </label>

            <input
              type="radio"
              className="btn-check"
              name="filter"
              id="unread"
              checked={filter === 'unread'}
              onChange={() => setFilter('unread')}
            />
            <label
              className="btn btn-outline-secondary"
              htmlFor="unread"
            >
              Unread
            </label>

            <input
              type="radio"
              className="btn-check"
              name="filter"
              id="read"
              checked={filter === 'read'}
              onChange={() => setFilter('read')}
            />
            <label
              className="btn btn-outline-secondary"
              htmlFor="read"
            >
              Read
            </label>
          </div>
        </div>

        {/* Notifications List */}
        <div className="notifications-list">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-5">
              <FaBell
                size={48}
                className="text-muted mb-3"
              />
              <h5 className="text-muted">
                No notifications found
              </h5>
              <p className="text-muted mb-0">
                You&apos;re all caught up!
              </p>
            </div>
          ) : (
            filteredNotifications.map(
              (notification) => (
                <div
                  key={notification.id}
                  className={`card mb-3 ${
                    !notification.read
                      ? 'border-primary'
                      : ''
                  }`}
                >
                  <div className="card-body">
                    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start gap-3">
                      {/* Content */}
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center mb-2">
                          {getNotificationIcon(
                            notification.type
                          )}
                          <h6 className="mb-0 ms-2">
                            {notification.title}
                          </h6>
                          {!notification.read && (
                            <span className="badge bg-primary ms-2">
                              New
                            </span>
                          )}
                        </div>

                        <p className="text-muted mb-1">
                          {notification.message}
                        </p>

                        <small className="text-muted">
                          {new Date(
                            notification.createdAt
                          ).toLocaleString()}
                        </small>
                      </div>

                      {/* Actions */}
                      <div className="d-flex gap-2">
                        {!notification.read && (
                          <Button
                            size="sm"
                            variant="outline-primary"
                            onClick={() =>
                              markAsRead(
                                notification.id
                              )
                            }
                          >
                            <FaCheck />
                          </Button>
                        )}

                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() =>
                            deleteNotification(
                              notification.id
                            )
                          }
                        >
                          <FaTimes />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Notifications;
