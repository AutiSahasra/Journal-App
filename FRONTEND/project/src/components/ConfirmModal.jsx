// A confirmation modal used before deleting a diary.
// Props:
//   message   -> text to show
//   onConfirm -> called when user clicks Delete
//   onCancel  -> called when user clicks Cancel
//   loading   -> disables buttons while delete request is running
function ConfirmModal({ message = "Are you sure?", onConfirm, onCancel, loading = false }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">♡</div>
        <p className="modal-message">{message}</p>
        <div className="modal-buttons">
          <button className="modal-btn modal-cancel" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="modal-btn modal-delete" onClick={onConfirm} disabled={loading}>
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
