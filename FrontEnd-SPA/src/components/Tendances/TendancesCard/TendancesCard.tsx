import backgroundImage from '../../../assets/icons/logo.jpg'
import type { Challenge, User } from '../../../utils/@types/@types'
import './TendancesCard.scss'


interface TendanceCardProps {
    challenge: Challenge;
    user:User
}
export default function TendancesCard({ challenge , user}:TendanceCardProps) {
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