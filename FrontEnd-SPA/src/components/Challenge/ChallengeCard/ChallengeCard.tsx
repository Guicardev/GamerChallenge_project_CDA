import backgroundImage from '../../../assets/icons/logo.jpg'
import './ChallengeCard.scss'


interface User {
  id: number;
  pseudo: string;
  // Ajoute d'autres propriétés si nécessaire
  // exemple: avatarUrl?: string;
}
interface Challenge {
  id: number;
  name: string;
  imageUrl: string;
  userId: number; // ID de l'utilisateur associé au défi
  // Ajoute d'autres propriétés si nécessaire
  // exemple: description?: string;
  // exemple: difficulty?: 'easy' | 'medium' | 'hard';
}


interface ChallengeCardProps {
  challenge: Challenge;
  user: User;
}

export default function ChallengeCard({ challenge, user }:ChallengeCardProps) {
    return (
        <a href="#" className="challenge-card">
            <div
                className="challenge-card__background"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                <div className="challenge-card__content">
                    <h2 className="challenge-card__title">
                        {challenge.name} par {user.pseudo}
                    </h2>
                    <p className="challenge-card__user">{user.pseudo}</p>
                </div>
            </div>
        </a>
    )
}
