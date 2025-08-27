import { useState } from "react"
import { loginUser } from "../../../api/auth"

export default function LoginModal({ onLoginSuccessful }) {
    
    const [mail, setMail] = useState('')
    const [password, setPassword] = useState('')
    const [feedback, setFeedback] = useState('')

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            await loginUser({mail, password })
            onLoginSuccessful()
        } catch (error) {
            setFeedback("La connexion a échoué. Veuillez vérifier vos informations.")
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Connexion</h2>
            <label>
                Email :
                <input
                    type="email"
                    name="mail"
                    value={mail}
                    onInput={(event) => { setMail(event.target.value) }}
                    required
                />
            </label>
            <label>
                Mot de passe :
                <input
                    type="password"
                    name="password"
                    value={password}
                    onInput={(event) => { setPassword(event.target.value) }}
                    required
                />
            </label>
            {feedback && (
                <p className="feedback error">
                    {feedback}
                </p>
            )}
            <button type="submit">Me connecter</button>
        </form>
    )
}