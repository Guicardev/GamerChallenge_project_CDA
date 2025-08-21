import TendancesCard from "./TendancesCard/TendancesCard";
import "./Tendances.scss"

interface User {
  id: number;
  pseudo: string;
  // Ajoute d'autres propriétés si nécessaire
  // exemple: avatarUrl?: string;
}
const users: User[] = [
  { id: 1, pseudo: "NinjaShadow" },
  { id: 2, pseudo: "DragonSlayer" },
  { id: 3, pseudo: "PixelMaster" },
  { id: 4, pseudo: "SpeedRunner" },
  { id: 5, pseudo: "GhostHacker" },
  { id: 6, pseudo: "IronGamer" },
  { id: 7, pseudo: "LunaStrike" },
  { id: 8, pseudo: "DarkSorcerer" },
  { id: 9, pseudo: "NeonSamurai" },
  { id: 10, pseudo: "CyberWolf" },
];
interface Challenge {
  id: number;
  name: string;
  imageUrl: string;
  userId: number; // ID de l'utilisateur associé au défi
  // Ajoute d'autres propriétés si nécessaire
  // exemple: description?: string;
  // exemple: difficulty?: 'easy' | 'medium' | 'hard';
}
const challenges: Challenge[] = [
  {
    id: 1,
    name: "Défi: Terminer Dark Souls sans mourir",
    imageUrl: "/assets/images/dark-souls.jpg", // Chemin local
    userId: 1,
  },
  {
    id: 2,
    name: "Speedrun de Mario en moins de 30 minutes",
    imageUrl: "https://example.com/mario-speedrun.jpg", // URL distante
    userId: 2,
  },
  {
    id: 3,
    name: "Créer un pixel art en 1 heure",
    imageUrl: "/assets/images/pixel-art.jpg", // Chemin local
    userId: 3,
  },
  {
    id: 4,
    name: "Battre le record du monde à Tetris",
    imageUrl: "https://example.com/tetris-record.jpg",
    userId: 4,
  },
  {
    id: 5,
    name: "Trouver tous les secrets de Zelda: Breath of the Wild",
    imageUrl: "/assets/images/zelda-secrets.jpg",
    userId: 5,
  },
  {
    id: 6,
    name: "Gagner 10 parties de suite à League of Legends",
    imageUrl: "https://example.com/lol-streak.jpg",
    userId: 6,
  },
  {
    id: 7,
    name: "Finir un jeu horreur les yeux bandés",
    imageUrl: "/assets/images/horror-blind.jpg",
    userId: 7,
  },
  {
    id: 8,
    name: "Créer un mod pour Skyrim en 48h",
    imageUrl: "https://example.com/skyrim-mod.jpg",
    userId: 8,
  },
  {
    id: 9,
    name: "Battre un boss de Monster Hunter avec un contrôleur cassé",
    imageUrl: "/assets/images/mh-controller.jpg",
    userId: 9,
  },
  {
    id: 10,
    name: "Streamer 24h sans dormir",
    imageUrl: "https://example.com/24h-stream.jpg",
    userId: 10,
  },
];


export function TendancesView() {
    const visibleChallenges = challenges.slice(0, 5)
    return (

        <div className="tendance-wrapper">

            <h2 className="section-title">Tendances</h2>
            <li className="tendance-grid">

                {visibleChallenges.slice(0, 5).map((challenge) => {
                    const user = users.find((u) => u.id === challenge.id);
                    return (
                        <TendancesCard
                            key={challenge.id}
                            challenge={challenge}
                            user={user}
                        />
                    );
                })}
            </li>
            <a href="#" className="btnVoirPlus">Voir plus</a>
        </div>
    )
}

