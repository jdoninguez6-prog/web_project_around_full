import {
  useContext,
  useState,
  type FormEvent,
} from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext";

function NewCard() {
  const { handleAddCard } =
    useContext(CurrentUserContext);

  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    handleAddCard({
      name,
      link,
    });
  };

  return (
    <form
      className="popup__form"
      name="new-card-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_card-name"
          name="name"
          placeholder="Título"
          minLength={2}
          maxLength={30}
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
          className="popup__input popup__input_type_url"
          name="link"
          placeholder="Enlace de la imagen"
          required
          type="url"
          value={link}
          onChange={(event) =>
            setLink(event.target.value)
          }
        />

        <span className="popup__error"></span>
      </label>

      <button
        className="button popup__button"
        type="submit"
      >
        Crear
      </button>
    </form>
  );
}

export default NewCard;