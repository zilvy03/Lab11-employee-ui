import React from 'react';

interface AlertBoxProps {
  children: React.ReactNode;
  type?: 'success' | 'warning' | 'danger' | 'info';
  onClose?: () => void;
}

const AlertBox: React.FC<AlertBoxProps> = ({
  children,
  type = 'warning',
  onClose,
}) => {
  return (
    <div
      className={`alert alert-${type} alert-dismissible fade show`}
      role="alert"
    >
      {children}
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={onClose}
      ></button>
    </div>
  );
};

export default AlertBox;