function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Modal Component</h2>
        <p>This is a reusable modal.</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default Modal;
