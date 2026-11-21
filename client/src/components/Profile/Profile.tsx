import type { UserData } from "../../types/UserData";

interface ProfileProps {
  user: UserData | null;
  onEditProfile: () => void;
  onAddCard: () => void;
  onEditAvatar: () => void;
}

function Profile({
  user,
  onEditProfile,
  onAddCard,
  onEditAvatar,
}: ProfileProps) {
  return (
    <section className="profile page__section">
      <div className="profile__image-container">
        <img
          className="profile__image"
          src={user?.avatar}
          alt={user?.name}
        />

        <button
          aria-label="Cambiar foto de perfil"
          className="profile__avatar-edit-button"
          type="button"
          onClick={onEditAvatar}
        ></button>
      </div>

      <div className="profile__info">
        <h1 className="profile__name">
          {user?.name}
        </h1>

        <button
          aria-label="Editar perfil"
          className="profile__edit-button"
          type="button"
          onClick={onEditProfile}
        ></button>

        <p className="profile__description">
          {user?.about}
        </p>
      </div>

      <button
        aria-label="Agregar tarjeta"
        className="profile__add-button"
        type="button"
        onClick={onAddCard}
      ></button>
    </section>
  );
}

export default Profile;