import { useEffect } from "react";
import "../styles/Toast.css";

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className={`toast-notification toast-${toast.type || "info"} animate-slide-up`}>
      <div className="toast-icon">
        {toast.type === "success" && "✓"}
        {toast.type === "info" && "✦"}
        {toast.type === "warning" && "!"}
      </div>
      <div className="toast-content">
        <div className="toast-title">{toast.title || "Notification"}</div>
        {toast.message && <div className="toast-message">{toast.message}</div>}
      </div>
      <button className="toast-close" onClick={onClose} aria-label="Close notification">
        ×
      </button>
    </div>
  );
}
