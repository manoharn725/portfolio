import { createPortal } from "react-dom";
import "./DeveloperModal.scss";

const DeveloperModal = ({ open, developer, onClose }) => {
  const name =
    developer?.projectDeveloperName || developer?.name || "Developer";
  const designation =
    developer?.projectDeveloperDesignation || developer?.designation;
  const image =
    developer?.projectDeveloperImage || developer?.image || "man";
  const imageName = image !== "#" ? image : "man";

  if (!open || !developer) {
    return null;
  }

  return createPortal(
    <div
      className="developer-modal__overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="developer-modal__box"
        role="dialog"
        aria-modal="true"
        aria-label={`${name} developer profile`}
      >
        <button
          type="button"
          className="developer-modal__close"
          aria-label="Close developer profile"
          onClick={onClose}
        />
        <div className="developer-modal__content">
          <div
            role="img"
            aria-label={`${name} profile photo`}
            className="developer-modal__image"
            style={{ backgroundImage: `var(--${imageName}-img)` }}
          />
          <div className="developer-modal__details">
            <div>
              <strong>Name:</strong> {name}
            </div>
            {designation && (
              <div>
                <strong>Role:</strong> {designation}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>,
    document.body
  );
};

export default DeveloperModal;
