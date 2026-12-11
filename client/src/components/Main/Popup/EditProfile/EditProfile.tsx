import { useContext, type FormEvent } from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext";
import { useFormWithValidation } from "../../../../hooks/useFormWithValidation";

function EditProfile() {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);

  const { values, errors, isValid, handleChange } = useFormWithValidation(
    {
      name: currentUser?.name ?? "",
      about: currentUser?.about ?? "",
    },
    true,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    handleUpdateUser({ name: values.name, about: values.about });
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
          className={`popup__input popup__input_type_name ${
            errors.name ? "popup__input_type_error" : ""
          }`}
          id="profile-name"
          name="name"
          placeholder="Nombre"
          minLength={2}
          maxLength={40}
          required
          type="text"
          value={values.name}
          onChange={handleChange}
        />
        <span
          id="profile-name-error"
          className={`popup__error ${errors.name ? "popup__error_visible" : ""}`}
        >
          {errors.name}
        </span>
      </label>

      <label className="popup__field">
        <input
          className={`popup__input popup__input_type_description ${
            errors.about ? "popup__input_type_error" : ""
          }`}
          id="profile-about"
          name="about"
          placeholder="Acerca de mí"
          minLength={2}
          maxLength={200}
          required
          type="text"
          value={values.about}
          onChange={handleChange}
        />
        <span
          id="profile-about-error"
          className={`popup__error ${errors.about ? "popup__error_visible" : ""}`}
        >
          {errors.about}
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

export default EditProfile;
