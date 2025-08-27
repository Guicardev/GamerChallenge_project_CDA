
import Navbar from "../NavBar/Navbar"
import "./Header.scss"
import logo from "../../assets/icons/logo.jpg"
import { useState, useRef } from "react"
import Modals from "../Modals/Modals"
import AuthModal from "../Modals/AuthModal/AuthModal"
import { useAuth } from "../../context/UserContext"

interface FormData {
  pseudo: string,
  mail: string,
  password: string,
  avatar: File | null,
  profil_public: boolean
};


export default function Header() {

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const loginButtonRef = useRef<HTMLButtonElement>(null)
  const handleOpenAuthModal = () => {
    setIsAuthModalOpen(true)
  }
  const { user } = useAuth()
  const handleCloseAuthModal = () => setIsAuthModalOpen(false)

  return (
    <header className="header">
      <div className="header__logo">
        <a href="/">
          <img src={logo} alt="Logo" />
        </a>
      </div>
      <Navbar />
      <div className="header__auth">
        {user
          ? (
            <span>
              Bonjour {user.pseudo}
            </span>
          )
          : (
            <button
              ref={loginButtonRef}
              className="login-button"
              onClick={handleOpenAuthModal}
              aria-haspopup="dialog"
              aria-expanded={isAuthModalOpen}
              aria-label="Se connecter ou s'inscrire"
            >
              Se connecter / S’inscrire
            </button>
          )
        }
      </div>

      {/* Modale d'inscription */}
      <Modals
        isOpen={isAuthModalOpen}
        onClose={handleCloseAuthModal}
      >
        <AuthModal onFinish={handleCloseAuthModal} />
      </Modals>

    </header>
  )
}


