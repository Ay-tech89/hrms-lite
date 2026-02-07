export const Alert = ({ type, message, onClose }) => {
  const alertClasses = {
    success: 'alert-success',
    error: 'alert-error',
    warning: 'alert-warning',
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
  };

  return (
    <div className={`alert ${alertClasses[type] || 'alert-success'}`}>
      <span className="text-lg flex-shrink-0">{icons[type]}</span>
      <span className="flex-grow">{message}</span>
      <button
        onClick={onClose}
        className="alert-close"
        aria-label="Close alert"
      >
        ×
      </button>
    </div>
  );
};
