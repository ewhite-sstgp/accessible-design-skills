import './dialog.css';

export function Dialog({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-title">{title}</div>
        <span className="dialog-x" onClick={onClose}>&times;</span>
        {children}
      </div>
    </div>
  );
}
