
import { useContext } from "react";

import Profile from "../Profile/Profile";
import Card from "./Card/Card";
import Popup from "./Popup/Popup";
import ImagePopup from "./Popup/ImagePopup/ImagePopup";

import CurrentUserContext from "../../contexts/CurrentUserContext";

import type {
  CardData,
  PopupConfig,
} from "../../types/types";

interface MainProps {
  cards: CardData[];
  popup: PopupConfig | null;
  selectedCard: CardData | null;
  onClosePopup: () => void;
  onCloseImagePopup: () => void;
  onCardClick: (card: CardData) => void;
  onOpenEditProfile: () => void;
  onOpenNewCard: () => void;
  onOpenEditAvatar: () => void;
  onLikeClick: (card: CardData) => void;
  onDeleteClick: (card: CardData) => void;
}

function Main({
  cards,
  popup,
  selectedCard,
  onClosePopup,
  onCloseImagePopup,
  onCardClick,
  onOpenEditProfile,
  onOpenNewCard,
  onOpenEditAvatar,
  onLikeClick,
  onDeleteClick,
}: MainProps) {
  const { currentUser } = useContext(CurrentUserContext);

  return (
    <main className="content">
      <Profile
        user={currentUser}
        onEditProfile={onOpenEditProfile}
        onAddCard={onOpenNewCard}
        onEditAvatar={onOpenEditAvatar}
      />

      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              onLikeClick={onLikeClick}
              onDeleteClick={onDeleteClick}
              onCardClick={onCardClick}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup
          title={popup.title}
          isOpen={popup !== null}
          onClose={onClosePopup}
        >
          {popup.children}
        </Popup>
      )}

      <ImagePopup
        card={selectedCard}
        onClose={onCloseImagePopup}
      />
    </main>
  );
}

export default Main;
