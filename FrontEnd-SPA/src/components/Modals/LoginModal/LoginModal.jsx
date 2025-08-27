import { useState } from "react"
import { loginUser } from "../../../api/auth"

export default function LoginModal({ onLoginSuccessful }) {
    
    const [mail, setMail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()

        loginUser({mail, password })

        onLoginSuccessful()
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
            <button type="submit">Me connecter</button>
        </form>
    )
}