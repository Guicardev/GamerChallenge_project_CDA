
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
  const handleOpenRegisterModal = () => {
    setIsRegisterModalOpen(true);
    setFeedback(null); // Réinitialiser le feedback à l'ouverture
  };
  const handleCloseRegisterModal = () => setIsRegisterModalOpen(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const handleSubmitRegister = async (data: FormData) => {
    console.log("Données du formulaire :", data);

      try {
        const result = registerUser(data); 
      console.log("Utilisateur inscrit :", result);
      setFeedback("Inscription réussie !");
      // Ne pas fermer la modale immédiatement pour laisser le temps de voir le feedback
      return "Inscription réussie !"; // Retourner le message de feedback 
      }  
     catch (err) {
      console.error("Erreur inscription :", err);
       const errorMessage = "Erreur dans l'inscription.";
      setFeedback(errorMessage);
      throw err; // Rejeter l'erreur pour que RegisterModal puisse aussi la gérer
      }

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
        <RegisterModal onSubmit={handleSubmitRegister} feedback={feedback} onSuccess={() => {
            setTimeout(() => {
              handleCloseRegisterModal();
              setFeedback(null);
            }, 2000); // Fermer après 2 secondes pour laisser le temps de voir le feedback
          }}
        />
      </Modals>

    </header>
  );
}


