import { useEffect } from 'react';

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose?.();
    }
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
      onMouseDown={(e) => {
        // close when clicking the overlay
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative max-w-lg rounded-xl bg-brand-dark/95 p-6 shadow-2xl">
        <header className="mb-4 flex items-start justify-between">
          <div>
            {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
          </div>
          <button
            onClick={onClose}
            className="btn-ghost text-sm text-slate-300"
            aria-label="Close dialog"
          >
            Close
          </button>
        </header>

        <div className="space-y-4 text-sm text-slate-200">{children}</div>
      </div>
    </div>
  );
}
