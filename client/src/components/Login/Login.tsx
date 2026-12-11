import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { useFormWithValidation } from "../../hooks/useFormWithValidation";

interface LoginProps {
  onLogin: (email: string, password: string) => void;
}

function Login({ onLogin }: LoginProps) {
  const { values, errors, isValid, handleChange } = useFormWithValidation({
    email: "",
    password: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    onLogin(values.email, values.password);
  };

  return (
    <div className="auth">
      <h2 className="auth__title">Log in</h2>

      <form className="auth__form" noValidate onSubmit={handleSubmit}>
        <label className="auth__field">
          <input
            className={`auth__input ${errors.email ? "auth__input_type_error" : ""}`}
            id="login-email"
          name="email"
            type="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
            required
          />
          <span id="login-email-error" className="auth__error">{errors.email}</span>
        </label>

        <label className="auth__field">
          <input
            className={`auth__input ${errors.password ? "auth__input_type_error" : ""}`}
            id="login-password"
          name="password"
            type="password"
            placeholder="Password"
            value={values.password}
            onChange={handleChange}
            required
          />
          <span id="login-password-error" className="auth__error">{errors.password}</span>
        </label>

        <button className="auth__button" type="submit" disabled={!isValid}>
          Log in
        </button>
      </form>

      <p className="auth__signup">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
}

export default Login;
