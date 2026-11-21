
interface HeaderProps {
  email: string;
  onLogout: () => void;
}

function Header({ email, onLogout }: HeaderProps) {
  return (
    <header className="header page__section">
      <img
        alt="Logotipo Around The U.S."
        className="logo header__logo"
        src="/images/logo.svg"
      />

      <div className="header__auth">
        <span className="header__email">{email}</span>

        <button
          className="header__logout"
          type="button"
          onClick={onLogout}
        >
          Log out
        </button>
      </div>
    </header>
  );
}

export default Header;
