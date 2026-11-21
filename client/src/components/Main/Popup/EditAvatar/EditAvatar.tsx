import {
  useContext,
  useRef,
  type FormEvent,
} from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext";

function EditAvatar() {
  const { handleUpdateAvatar } =
    useContext(CurrentUserContext);

  const avatarRef =
    useRef<HTMLInputElement>(null);

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (avatarRef.current) {
      handleUpdateAvatar({
        avatar: avatarRef.current.value,
      });
    }
  };

  return (
    <form
      className="popup__form"
      name="edit-avatar-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          name="avatar"
          placeholder="Enlace a la imagen"
          required
          type="url"
          ref={avatarRef}
        />

        <span className="popup__error"></span>
      </label>

      <button
        className="button popup__button"
        type="submit"
      >
        Guardar
      </button>
    </form>
  );
}

export default EditAvatar;