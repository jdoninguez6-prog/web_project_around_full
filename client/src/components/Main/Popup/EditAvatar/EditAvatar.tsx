import { useContext, type FormEvent } from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext";
import { useFormWithValidation } from "../../../../hooks/useFormWithValidation";

function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);

  const { values, errors, isValid, handleChange } = useFormWithValidation({
    avatar: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    handleUpdateAvatar({ avatar: values.avatar });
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
          className={`popup__input popup__input_type_url ${
            errors.avatar ? "popup__input_type_error" : ""
          }`}
          id="avatar-link"
          name="avatar"
          placeholder="Enlace a la imagen"
          required
          type="url"
          value={values.avatar}
          onChange={handleChange}
        />
        <span
          id="avatar-link-error"
          className={`popup__error ${errors.avatar ? "popup__error_visible" : ""}`}
        >
          {errors.avatar}
        </span>
      </label>

      <button
        className={`button popup__button ${!isValid ? "popup__button_disabled" : ""}`}
        type="submit"
        disabled={!isValid}
      >
        Guardar
      </button>
    </form>
  );
}

export default EditAvatar;
