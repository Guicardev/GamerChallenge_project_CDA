import backgroundImage from '../../../assets/icons/logo.jpg'
import type { Challenge, User } from '../../../utils/@types/@types';
import './ChallengeCard.scss'



interface ChallengeCardProps {
  challenge: Challenge ;
  user: User;
}

export default function ChallengeCard({ challenge , user } : ChallengeCardProps) {
    return (
        <a href={`/challenge/:${challenge.id_challenge}`} className="challenge-card">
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
