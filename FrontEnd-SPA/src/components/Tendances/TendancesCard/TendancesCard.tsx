import backgroundImage from '../../../assets/icons/logo.jpg'
import './TendancesCard.scss'


interface User {
  id: number;
  pseudo: string;
}
interface Challenge {
  id: number;
  name: string;
  imageUrl: string;
  userId: number; 
}


interface ChallengeCardProps {
  challenge: Challenge;
  user: User;
}



export default function TendancesCard({ challenge , user}:ChallengeCardProps) {
    return (
        <a href="#" className="tendance-card">
            <div
                className="tendance-card__background"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                <div className="tendance-card__content">
                    <h2 className="tendance-card__title">
                        {challenge.name} par {user.pseudo}
                    </h2>
                    <p className="tendance-card__user">{user.pseudo}</p>
                </div>
            </div>
        </a>
    )
}