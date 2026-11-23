
import Popup from "../Popup";
import type { CardData } from "../../../../types/types";

interface ImagePopupProps {
  card: CardData | null;
  onClose: () => void;
}

function ImagePopup({ card, onClose }: ImagePopupProps) {
  return (
    <Popup
      isOpen={card !== null}
      onClose={onClose}
    >
      {card && (
        <>
          <img
            className="popup__image"
            src={card.link}
            alt={card.name}
          />
          <p className="popup__caption">{card.name}</p>
        </>
      )}
    </Popup>
  );
}

export default ImagePopup;
