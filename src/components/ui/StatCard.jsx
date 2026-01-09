import React from 'react';

const StatCard = ({ title, value, icon, color = 'primary' }) => {
  return (
    <div className={`card border-${color} mb-3`}>
      <div className="card-body">
        <div className="d-flex align-items-center">
          <div className={`text-${color} me-3 fs-1`}>
            {icon}
          </div>
          <div>
            <h5 className="card-title mb-1">{value}</h5>
            <p className="card-text text-muted mb-0">{title}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
