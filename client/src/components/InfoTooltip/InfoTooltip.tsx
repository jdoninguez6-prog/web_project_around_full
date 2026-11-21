
interface InfoTooltipProps {
  isOpen: boolean;
  isSuccess: boolean;
  onClose: () => void;
}

function InfoTooltip({
  isOpen,
  isSuccess,
  onClose,
}: InfoTooltipProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="popup popup_is-opened">
      <div className="popup__container">
        <button
          className="popup__close"
          type="button"
          aria-label="Close"
          onClick={onClose}
        />

        <div className="popup__content">
          <h2 className="popup__title">
            {isSuccess
              ? "Success!"
              : "Something went wrong. Please try again."}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default InfoTooltip;
