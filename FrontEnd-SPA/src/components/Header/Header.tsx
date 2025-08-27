
import Navbar from "../NavBar/Navbar";
import "./Header.scss";
import logo from "../../assets/icons/logo.jpg";
import { useState, useRef } from "react";
import Modals from "../Modals/Modals";
import RegisterModal from "../Modals/RegisterModal/RegisterModal";
import { registerUser } from "../../api/auth";

interface FormData {
    pseudo: string,
    mail: string,
    password: string,
    avatar: File | null,
    profil_public: boolean 
};


export default function Header() {

  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const loginButtonRef = useRef<HTMLButtonElement>(null);
  const handleOpenRegisterModal = () => setIsRegisterModalOpen(true);
  const handleCloseRegisterModal = () => setIsRegisterModalOpen(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const handleSubmitRegister = async (data: FormData) => {
    console.log("Données du formulaire :", data);

      try {
        const result = registerUser(data);
        console.log("Utilisateur inscrit :", result);

        setFeedback("Inscription réussie !");
        handleCloseRegisterModal();
        setFeedback(null); // ça ferme le message
      }  
     catch (err) {
       console.error("Erreur inscription :", err);
       setFeedback ("Erreur dans l'inscription.")
      }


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
        <RegisterModal onSubmit={handleSubmitRegister} feedback={feedback} />
      </Modals>

    </header>
  );
}


