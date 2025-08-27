import "./ChallengeView.scss";
import ChallengeCard from "../ChallengeCard/ChallengeCard"
import { Link } from "react-router"
import { useAuth } from "../../../context/UserContext"
import type { Challenge , User } from "../../../utils/@types/@types";


// interface User {
//   id: number;
//   pseudo: string;
//   // Ajoute d'autres propriétés si nécessaire
//   // exemple: avatarUrl?: string;
// }
// const users: User[] = [
//   { id: 1, pseudo: "NinjaShadow" },
//   { id: 2, pseudo: "DragonSlayer" },
//   { id: 3, pseudo: "PixelMaster" },
//   { id: 4, pseudo: "SpeedRunner" },
//   { id: 5, pseudo: "GhostHacker" },
//   { id: 6, pseudo: "IronGamer" },
//   { id: 7, pseudo: "LunaStrike" },
//   { id: 8, pseudo: "DarkSorcerer" },
//   { id: 9, pseudo: "NeonSamurai" },
//   { id: 10, pseudo: "CyberWolf" },
// ];
// interface Challenge {
//   id: number;
//   name: string;
//   imageUrl: string;
//   userId: number; // ID de l'utilisateur associé au défi
//   // Ajoute d'autres propriétés si nécessaire
//   // exemple: description?: string;
//   // exemple: difficulty?: 'easy' | 'medium' | 'hard';
// }
// const challengesData: Challenge[] = [
//   {
//     id: 1,
//     name: "Défi: Terminer Dark Souls sans mourir",
//     imageUrl: "/assets/images/dark-souls.jpg", // Chemin local
//     userId: 1,
//   },
//   {
//     id: 2,
//     name: "Speedrun de Mario en moins de 30 minutes",
//     imageUrl: "https://example.com/mario-speedrun.jpg", // URL distante
//     userId: 2,
//   },
//   {
//     id: 3,
//     name: "Créer un pixel art en 1 heure",
//     imageUrl: "/assets/images/pixel-art.jpg", // Chemin local
//     userId: 3,
//   },
//   {
//     id: 4,
//     name: "Battre le record du monde à Tetris",
//     imageUrl: "https://example.com/tetris-record.jpg",
//     userId: 4,
//   },
//   {
//     id: 5,
//     name: "Trouver tous les secrets de Zelda: Breath of the Wild",
//     imageUrl: "/assets/images/zelda-secrets.jpg",
//     userId: 5,
//   },
//   {
//     id: 6,
//     name: "Gagner 10 parties de suite à League of Legends",
//     imageUrl: "https://example.com/lol-streak.jpg",
//     userId: 6,
//   },
//   {
//     id: 7,
//     name: "Finir un jeu horreur les yeux bandés",
//     imageUrl: "/assets/images/horror-blind.jpg",
//     userId: 7,
//   },
//   {
//     id: 8,
//     name: "Créer un mod pour Skyrim en 48h",
//     imageUrl: "https://example.com/skyrim-mod.jpg",
//     userId: 8,
//   },
//   {
//     id: 9,
//     name: "Battre un boss de Monster Hunter avec un contrôleur cassé",
//     imageUrl: "/assets/images/mh-controller.jpg",
//     userId: 9,
//   },
//   {
//     id: 10,
//     name: "Streamer 24h sans dormir",
//     imageUrl: "https://example.com/24h-stream.jpg",
//     userId: 10,
//   },
// ];
interface ChallengeViewProps {
  challengesData: Challenge[];
  limit? : number,
  title: string,
  viewMode?: "homepage" | "challenges-page";
}
export default function ChallengeView({ challengesData, limit , title , viewMode }: ChallengeViewProps ) {

    const visibleChallenges = limit? challengesData.slice(0,limit) : challengesData;

    const { user } = useAuth()

    return (
        <div className={`challenge-wrapper ${viewMode}`}  >

            <h2 className="section-title">{title || "Défis"}</h2>

            {user && (
                <Link to="/challenge/new">Créer un challenge</Link>
            )}

            <div className="challenge-grid">
            {visibleChallenges.map((challenge) => {
                const user: User = challenge.created_by
                return (
                    <ChallengeCard
                    key={challenge.id_challenge.toString()}
                    challenge={ challenge}
                    user={ user }
                    />
                );
            })}
            </div>
            <a href="/challenge" className="btnVoirPlus">Voir plus</a>
        </div>
    )
}