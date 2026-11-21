import {
  useContext,
  useState,
  type FormEvent,
} from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext";

function EditProfile() {
  const { currentUser, handleUpdateUser } =
    useContext(CurrentUserContext);

  const [name, setName] = useState(
    currentUser?.name || "",
  );

  const [description, setDescription] =
    useState(currentUser?.about || "");

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    handleUpdateUser({
      name,
      about: description,
    });
  };

  return (
    <form
      className="popup__form"
      name="edit-profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_name"
          name="name"
          placeholder="Nombre"
          minLength={2}
          maxLength={40}
          required
          type="text"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
        />

        <span className="popup__error"></span>
      </label>

      <label className="popup__field">
        <input
          className="popup__input popup__input_type_description"
          name="about"
          placeholder="Acerca de mí"
          minLength={2}
          maxLength={200}
          required
          type="text"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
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

export default EditProfile;