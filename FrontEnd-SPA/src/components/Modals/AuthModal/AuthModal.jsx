import { useState } from "react"
import "./AuthModal.scss"

import RegisterModal from "../RegisterModal/RegisterModal"
import { registerUser } from "../../../api/auth"

import LoginModal from "../LoginModal/LoginModal"

export default function AuthModal() {

    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
    const openLoginModal = (event) => {
        event.preventDefault()
        setIsLoginModalOpen(true)
        setRegisterModalOpen(false)
    }

    const [isRegisterModalOpen, setRegisterModalOpen] = useState(false)
    const openRegisterModal = (event) => {
        event.preventDefault()
        setRegisterModalOpen(true)
        setIsLoginModalOpen(false)
    }

    const [feedback, setFeedback] = useState(null)

    const handleSubmitRegister = async (data) => {
        console.log("Données du formulaire :", data)

        try {
            const result = await registerUser(data)
            console.log("Utilisateur inscrit :", result)
            setFeedback("Inscription réussie !")
            // Ne pas fermer la modale immédiatement pour laisser le temps de voir le feedback
            return "Inscription réussie !" // Retourner le message de feedback 
        }
        catch (err) {
            console.error("Erreur inscription :", err)
            const errorMessage = "Erreur dans l'inscription."
            setFeedback(errorMessage)
            throw err // Rejeter l'erreur pour que RegisterModal puisse aussi la gérer
        }
    }

    let modalContent = null

    if (isLoginModalOpen) {
        modalContent = (
            <LoginModal />
        )
    }
    else if (isRegisterModalOpen) {
        modalContent = (
            <RegisterModal onSubmit={handleSubmitRegister} feedback={feedback} />
        )
    }
    else {
        modalContent = (
            <nav>
                <div>
                    <a href="#login" className="login-button" onClick={openLoginModal}>
                        Connexion
                    </a>
                </div>
                <div>
                    <a href="#register" className="register-button" onClick={openRegisterModal}>
                        Inscription
                    </a>
                </div>
            </nav>
        )
    }

    return modalContent
}