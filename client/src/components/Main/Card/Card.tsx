
import type { KeyboardEvent } from "react";
import type { CardData } from "../../../types/CardData";

interface CardProps {
  card: CardData;
  onLikeClick: (card: CardData) => void;
  onDeleteClick: (card: CardData) => void;
  onCardClick: (card: CardData) => void;
}

function Card({
  card,
  onLikeClick,
  onDeleteClick,
  onCardClick,
}: CardProps) {
  const handleImageKeyDown = (
    event: KeyboardEvent<HTMLImageElement>,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onCardClick(card);
    }
  };

  return (
    <li className="card">
      <img
        className="card__image"
        src={card.link}
        alt={card.name}
        role="button"
        tabIndex={0}
        aria-label={`Ampliar imagen: ${card.name}`}
        onClick={() => onCardClick(card)}
        onKeyDown={handleImageKeyDown}
      />

      <button
        aria-label="Eliminar tarjeta"
        className="card__delete-button"
        type="button"
        onClick={() => onDeleteClick(card)}
      ></button>

      <div className="card__description">
        <h2 className="card__title">{card.name}</h2>

        <button
          aria-label="Me gusta"
          className={`card__like-button ${
            card.isLiked ? "card__like-button_is-active" : ""
          }`}
          type="button"
          onClick={() => onLikeClick(card)}
        ></button>
      </div>
    </li>
  );
}

export default Card;
