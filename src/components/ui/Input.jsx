import React from 'react';

const Input = ({ label, type = 'text', className = '', ...props }) => {
  return (
    <div className="mb-3">
      {label && <label className="form-label">{label}</label>}
      <input type={type} className={`form-control ${className}`} {...props} />
    </div>
  );
};

export default Input;
