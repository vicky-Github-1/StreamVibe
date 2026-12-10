export function Loading({ label = 'Loading movies…' }) {
  return <div className="load-state" role="status"><span className="spinner" />{label}</div>;
}

export function ErrorMessage({ message, onRetry }) {
  return <div className="error-state" role="alert"><p>{message}</p>{onRetry && <button className="button button-outline" onClick={onRetry}>Try again</button>}</div>;
}
