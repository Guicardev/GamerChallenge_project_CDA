
import Navbar from "../NavBar/Navbar";
import "./Header.scss";
import logo from "../../assets/icons/logo.jpg";
import { useState, useRef } from "react";
import Modals from "../Modals/Modals";
import RegisterModal from "../Modals/RegisterModal/RegisterModal";

interface FormData {
  pseudo: string;
  email: string;
  password: string;
  avatar: File | null;
  public: boolean;
}



export default function Header() {

  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const loginButtonRef = useRef<HTMLButtonElement>(null);
  const handleOpenRegisterModal = () => setIsRegisterModalOpen(true);
  const handleCloseRegisterModal = () => setIsRegisterModalOpen(false);

  const handleSubmitRegister = (data: FormData) => {
    console.log("Données du formulaire :", data);

    
    //?  envoi des données au backend


    handleCloseRegisterModal();
  };
  return (
    <header className="header">
      <div className="header__logo">
        <a href="/">
          <img src={logo} alt="Logo" />
        </a>
      </div>
      <Navbar />
      <div className="header__auth">
        <button
          ref={loginButtonRef}
          className="login-button"
          onClick={handleOpenRegisterModal}
          aria-haspopup="dialog"
          aria-expanded={isRegisterModalOpen}
          aria-label="Se connecter ou s'inscrire"
        >
          Se connecter / S’inscrire
        </button>
      </div>

      {/* Modale d'inscription */}
      <Modals
        isOpen={isRegisterModalOpen}
        onClose={handleCloseRegisterModal}
        
      >
        <RegisterModal onSubmit={handleSubmitRegister} />
      </Modals>

    </header>
  );
}


