import { useContext, type FormEvent } from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext";
import { useFormWithValidation } from "../../../../hooks/useFormWithValidation";

function NewCard() {
  const { handleAddCard } = useContext(CurrentUserContext);

  const { values, errors, isValid, handleChange } = useFormWithValidation({
    name: "",
    link: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    handleAddCard({ name: values.name, link: values.link });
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
          className={`popup__input popup__input_type_card-name ${
            errors.name ? "popup__input_type_error" : ""
          }`}
          id="card-name"
          name="name"
          placeholder="Título"
          minLength={2}
          maxLength={30}
          required
          type="text"
          value={values.name}
          onChange={handleChange}
        />
        <span
          id="card-name-error"
          className={`popup__error ${errors.name ? "popup__error_visible" : ""}`}
        >
          {errors.name}
        </span>
      </label>

      <label className="popup__field">
        <input
          className={`popup__input popup__input_type_url ${
            errors.link ? "popup__input_type_error" : ""
          }`}
          id="card-link"
          name="link"
          placeholder="Enlace de la imagen"
          required
          type="url"
          value={values.link}
          onChange={handleChange}
        />
        <span
          id="card-link-error"
          className={`popup__error ${errors.link ? "popup__error_visible" : ""}`}
        >
          {errors.link}
        </span>
      </label>

      <button
        className={`button popup__button ${!isValid ? "popup__button_disabled" : ""}`}
        type="submit"
        disabled={!isValid}
      >
        Crear
      </button>
    </form>
  );
}

export default NewCard;
