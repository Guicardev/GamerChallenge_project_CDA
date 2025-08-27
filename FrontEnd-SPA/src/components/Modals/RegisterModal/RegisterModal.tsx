import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import "./RegisterModal.scss";

interface FormData {
    pseudo: string,
    mail: string,
    password: string,
    avatar: File | null,
    profil_public: boolean 
};

type RegisterModalProps = {
    onSubmit: (data: FormData) => void;
    feedback?: string | null;
    onSuccess?: () => void ;
};

export default function RegisterModal({ onSubmit , feedback }: RegisterModalProps) {

    //Definition des fonction de State React pour les données du formulaire 
    const [formData, setFormData] = useState<FormData>({
        pseudo: '',
        mail: '',
        password: '',
        avatar: null,
        profil_public: false,
    });
    // Fonction de gestion d'upload de fichier Avatar 
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFormData({ ...formData, avatar: e.target.files![0] });
        }
    };
    // Fonction de gestion des donnees du formulaire lors de changement des champs
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === "checkbox" ? checked : value;
        setFormData({ ...formData, [name]: newValue })
    }
    // Fonction de gestion du submit du formulaire
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(formData);
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>Inscription</h2>
            <label>
                <p className="label-name">
                    Pseudo :
                </p>

                <input
                    type="text"
                    name="pseudo"
                    value={formData.pseudo}
                    onChange={handleChange}
                    required
                />
            </label>
            <label>
                Email :
                <input
                    type="email"
                    name="mail"
                    value={formData.mail}
                    onChange={handleChange}
                    required
                />
            </label>
            <label>
                Mot de passe :
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
            </label>
            <label>
                Avatar :
                <input
                    type="file"
                    name="avatar"
                    onChange={handleFileChange}
                />
            </label>
            <label>
                Profil public :
                <input
                    type="checkbox"
                    name="profil_public"
                    checked={formData.profil_public}
                    onChange={handleChange}
                />
            </label>

        {feedback && (

            <p className={`feedback ${feedback.includes("Erreur") ? "error" : "success"}`}>
          {feedback}
         </p>
        )}

            <button type="submit">S'inscrire</button>
        </form>
    )
}