import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import "./RegisterModal.scss";

interface FormData {
    pseudo: string,
    email: string,
    password: string,
    avatar: File | null,
    public: boolean
};

type RegisterModalProps = {
    onSubmit: (data: FormData) => void;
};

export default function RegisterModal({ onSubmit }: RegisterModalProps) {

    //Definition des fonction de State React pour les données du formulaire 
    const [formData, setFormData] = useState<FormData>({
        pseudo: '',
        email: '',
        password: '',
        avatar: null,
        public: false,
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
                    name="email"
                    value={formData.email}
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
                    name="public"
                    checked={formData.public}
                    onChange={handleChange}
                />
            </label>
            <button type="submit">S'inscrire</button>
        </form>
    )
}