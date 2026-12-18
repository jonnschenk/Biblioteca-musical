import './styles.css';

function StatusMessage({ type = 'info', message, onRetry }) {
  return (
    <div
      className={`status-message status-message--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="status-message__button" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}

export default StatusMessage;
