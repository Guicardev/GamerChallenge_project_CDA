import "./Header.scss";

function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <img src="../../assets/icons/logo.jpg" alt="Logo" />
      </div>
      <nav className="header__nav">
        <a href="#">Actus</a>
        <a href="#">Jeux</a>
        <a href="#">Tendance</a>
        <a href="#">À propos</a>
      </nav>
      <div className="header__auth">
        <a href="#">Se connecter / S’inscrire</a>
      </div>
    </header>
  );
}

export default Header;
