
import { useState } from "react";
import { Link } from "react-router-dom";

interface RegisterProps {
  onRegister: (email: string, password: string) => void;
}

function Register({ onRegister }: RegisterProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onRegister(email, password);
  };

  return (
    <div className="auth">
      <h2 className="auth__title">Sign up</h2>

      <form className="auth__form" onSubmit={handleSubmit}>
        <input
          className="auth__input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          className="auth__input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button className="auth__button" type="submit">
          Sign up
        </button>
      </form>

      <p className="auth__signup">
        Already have an account?{" "}
        <Link to="/signin">Log in</Link>
      </p>
    </div>
  );
}

export default Register;
