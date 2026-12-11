import { useEffect, type MouseEvent } from "react";

interface InfoTooltipProps {
  isOpen: boolean;
  isSuccess: boolean;
  onClose: () => void;
}

function InfoTooltip({ isOpen, isSuccess, onClose }: InfoTooltipProps) {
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

  if (!isOpen) {
    return null;
  }

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="popup popup_is-opened" onMouseDown={handleOverlayClick}>
      <div className="popup__container">
        <button
          className="popup__close"
          type="button"
          aria-label="Close"
          onClick={onClose}
        />

        <div className="popup__content">
          <h2 className="popup__title">
            {isSuccess ? "Success!" : "Something went wrong. Please try again."}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default InfoTooltip;
