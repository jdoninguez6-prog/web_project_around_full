import type { CardData } from "../../../types/CardData";

interface CardProps {
  card: CardData;
  onLikeClick: (card: CardData) => void;
  onDeleteClick: (card: CardData) => void;
}

function Card({
  card,
  onLikeClick,
  onDeleteClick,
}: CardProps) {
  return (
    <li className="card">
      <img
        className="card__image"
        src={card.link}
        alt={card.name}
      />

      <button
        aria-label="Eliminar tarjeta"
        className="card__delete-button"
        type="button"
        onClick={() => onDeleteClick(card)}
      ></button>

      <div className="card__description">
        <h2 className="card__title">
          {card.name}
        </h2>

        <button
          aria-label="Me gusta"
          className={`card__like-button ${
            card.isLiked
              ? "card__like-button_is-active"
              : ""
          }`}
          type="button"
          onClick={() => onLikeClick(card)}
        ></button>
      </div>
    </li>
  );
}

export default Card;