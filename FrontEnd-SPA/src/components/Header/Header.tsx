import Navbar from "../NavBar/Navbar";
import "./Header.scss";
import logo from "../../assets/icons/logo.jpg";

function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <a href="/">
        <img src={logo} alt="Logo" />
        </a>
      </div>
        <Navbar />
      <div className="header__auth">
        <a href="#" className="login">Se connecter / S’inscrire</a>
      </div>
    </header>
  );
}

export default Header;
