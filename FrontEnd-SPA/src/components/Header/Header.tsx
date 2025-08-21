import Navbar from "../NavBar/Navbar";
import "./Header.scss";
import logo from "../../assets/icons/logo.jpg";

function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <img src={logo} alt="Logo" />
      </div>
        <Navbar />
      <div className="header__auth">
        <a href="#" className="login">Se connecter / S’inscrire</a>
      </div>
    </header>
  );
}

export default Header;
