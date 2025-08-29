import { useEffect, useState } from 'react';
import backgroundImage from '../../../assets/icons/logo.jpg'
import type { Challenge, Game, User } from '../../../utils/@types/@types';
import './ChallengeCard.scss'
import { getGameById } from '../../../api/game';



interface ChallengeCardProps {
    challenge: Challenge;
    user: User;
}


export default function ChallengeCard({ challenge, user }: ChallengeCardProps) {
    const [bgImage , setBgImage] = useState("")

     useEffect(() => {
        const fetchBgImage = async () => {
            try {
                if (!challenge?.id_games) {
                    console.error("id_games is undefined");
                    return;
                }
                const game: Game | null = await getGameById(challenge.id_games);
                if (game?.background_image) {
                    setBgImage(game.background_image);
                }
            } catch (error) {
                console.error("Failed to fetch game:", error);
            }
        };
        fetchBgImage();
    }, [challenge?.id_games]);

    return (
        <a href={`/challenge/${challenge.id_challenge}`} className="challenge-card">
            <div
                className="challenge-card__background"
                style={{ backgroundImage: `url(${ bgImage || backgroundImage})` }}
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
