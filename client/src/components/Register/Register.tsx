import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { useFormWithValidation } from "../../hooks/useFormWithValidation";

interface RegisterProps {
  onRegister: (email: string, password: string) => void;
}

function Register({ onRegister }: RegisterProps) {
  const { values, errors, isValid, handleChange } = useFormWithValidation({
    email: "",
    password: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    onRegister(values.email, values.password);
  };

  return (
    <div className="auth">
      <h2 className="auth__title">Sign up</h2>

      <form className="auth__form" noValidate onSubmit={handleSubmit}>
        <label className="auth__field">
          <input
            className={`auth__input ${errors.email ? "auth__input_type_error" : ""}`}
            id="register-email"
          name="email"
            type="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
            required
          />
          <span id="register-email-error" className="auth__error">{errors.email}</span>
        </label>

        <label className="auth__field">
          <input
            className={`auth__input ${errors.password ? "auth__input_type_error" : ""}`}
            id="register-password"
          name="password"
            type="password"
            placeholder="Password (min. 8 characters)"
            minLength={8}
            value={values.password}
            onChange={handleChange}
            required
          />
          <span id="register-password-error" className="auth__error">{errors.password}</span>
        </label>

        <button className="auth__button" type="submit" disabled={!isValid}>
          Sign up
        </button>
      </form>

      <p className="auth__signup">
        Already have an account? <Link to="/signin">Log in</Link>
      </p>
    </div>
  );
}

export default Register;
