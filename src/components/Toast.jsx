// Show a short success or error message.
export default function Toast({ message, type = "success", onClose }) {
  if (!message) return null;
  return (
    <div className={`toast toast-${type}`} role="status">
      <span>{type === "success" ? "✓" : "!"}</span>
      {message}
      <button onClick={onClose} aria-label="Dismiss">
        ×
      </button>
    </div>
  );
}
