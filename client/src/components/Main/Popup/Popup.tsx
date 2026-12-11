import { useEffect, type ReactNode, type MouseEvent } from "react";

interface PopupProps {
  title?: string;
  children: ReactNode;
  onClose: () => void;
  isOpen: boolean;
}

function Popup({ title, children, onClose, isOpen }: PopupProps) {
  // Sprint 7: close with the Esc key while the popup is open.
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Sprint 7: close by clicking the dark overlay outside the window.
  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`popup ${isOpen ? "popup_is-opened" : ""}`}
      onMouseDown={handleOverlayClick}
    >
      <div
        className={`popup__content ${
          !title ? "popup__content_content_image" : ""
        }`}
      >
        <button
          aria-label="Cerrar"
          className="popup__close"
          type="button"
          onClick={onClose}
        ></button>

        {title && <h3 className="popup__title">{title}</h3>}

        {children}
      </div>
    </div>
  );
}

export default Popup;
