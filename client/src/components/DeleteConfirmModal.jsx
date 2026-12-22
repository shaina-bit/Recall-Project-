import { useEffect } from "react";
import { Trash2, X, Sparkles } from "lucide-react";

function DeleteConfirmModal({ item, isDeleting, error, onCancel, onConfirm }) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isDeleting) {
        onCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, isDeleting, onCancel]);

  if (!item) return null;

  return (
    <div
      className="delete-confirm-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onCancel();
        }
      }}
    >
      <div
        className="delete-confirm-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-confirm-title"
        aria-describedby="delete-confirm-description"
      >
        <button
          type="button"
          className="delete-confirm-close"
          onClick={onCancel}
          disabled={isDeleting}
          aria-label="Close confirmation"
        >
          <X size={19} />
        </button>

        <div className="delete-confirm-icon">
          <Trash2 size={27} />
        </div>

        <span className="delete-confirm-eyebrow">
          A LITTLE HOUSEKEEPING <Sparkles size={13} />
        </span>

        <h2 id="delete-confirm-title">Let this memory go?</h2>

        <p id="delete-confirm-description">
          You're about to delete <strong>“{item.title}”</strong> from your
          collection. This action cannot be undone.
        </p>

        {error && (
          <p className="delete-confirm-error" role="alert">
            {error}
          </p>
        )}

        <div className="delete-confirm-actions">
          <button
            type="button"
            className="delete-cancel-button"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Keep memory
          </button>

          <button
            type="button"
            className="delete-confirm-button"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            <Trash2 size={16} />
            {isDeleting ? "Deleting..." : "Yes, delete"}
          </button>
        </div>

        <span className="delete-confirm-decoration">✳</span>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;
