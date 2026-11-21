
import { Link, useLocation } from "react-router-dom";

function AuthHeader() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/signin";

  return (
    <header className="header page__section">
      <img
        alt="Logotipo Around The U.S."
        className="logo header__logo"
        src="/images/logo.svg"
      />

      <div className="header__auth">
        <Link className="header__logout" to={isLoginPage ? "/signup" : "/signin"}>
          {isLoginPage ? "Sign up" : "Log in"}
        </Link>
      </div>
    </header>
  );
}

export default AuthHeader;
