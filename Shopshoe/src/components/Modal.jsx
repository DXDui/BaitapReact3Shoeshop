function Modal({ content, onClose }) {
  if (!content) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Product Detail</h2>

          <button onClick={onClose}>X</button>
        </div>

        <div className="modal-body">
          <div className="modal-image">
            <img src={content.image} alt={content.name} />
          </div>

          <div className="modal-info">
            <h3>{content.name}</h3>

            <p>
              <strong>Price:</strong> {content.price} $
            </p>

            <p>
              <strong>Alias:</strong> {content.alias}
            </p>

            <p>
              <strong>Description:</strong>
              <br />
              {content.description}
            </p>

            <p>
              <strong>Short Description:</strong>
              <br />
              {content.shortDescription}
            </p>

            <p>
              <strong>Quantity:</strong> {content.quantity}
            </p>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
