import { useEffect } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import { useNotifications } from '../../app/store';
import { FaBell, FaCheck } from 'react-icons/fa';

const OperatorNotifications = () => {
  const { notifications, markAsRead, clearAll } =
    useNotifications();

  useEffect(() => {
    // Load mock notifications for operator
    // Normally handled in store/service
  }, []);

  const handleMarkAsRead = (id) => {
    markAsRead(id);
  };

  const handleClearAll = () => {
    clearAll();
  };

  return (
    <MainLayout>
      <div className="notifications-page container-fluid px-2 px-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-4">
          <h2 className="mb-0">
            Operator Notifications
          </h2>

          {notifications.length > 0 && (
            <button
              className="btn btn-outline-danger"
              onClick={handleClearAll}
            >
              Clear All
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="notifications-list">
          {notifications.length === 0 ? (
            <div className="text-center py-5">
              <FaBell
                size={48}
                className="text-muted mb-3"
              />
              <p className="text-muted mb-0">
                No notifications
              </p>
            </div>
          ) : (
            notifications.map(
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
                    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start gap-2">
                      {/* Content */}
                      <div className="flex-grow-1">
                        <p className="mb-1">
                          {notification.message}
                        </p>
                        <small className="text-muted">
                          {new Date(
                            notification.createdAt
                          ).toLocaleString()}
                        </small>
                      </div>

                      {/* Action */}
                      {!notification.read && (
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() =>
                            handleMarkAsRead(
                              notification.id
                            )
                          }
                        >
                          <FaCheck />
                        </button>
                      )}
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

export default OperatorNotifications;
