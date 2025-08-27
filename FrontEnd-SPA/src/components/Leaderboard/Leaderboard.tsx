import LeaderboardListItem from "./LeaderboardListItem/LeaderboardListItem copy"
import "./Leaderboard.scss"
import type { User } from "../../utils/@types/@types"

// interface User {
//   id: number;
//   pseudo: string;
//   score: number; 
// }
// const users: User[] = [
//   { id: 1, pseudo: "NinjaShadow", score: 1500 },
//   { id: 2, pseudo: "DragonSlayer", score: 1200 },
//   { id: 3, pseudo: "PixelMaster", score: 1800 },
//   { id: 4, pseudo: "SpeedRunner", score: 1800 },
//   { id: 5, pseudo: "GhostHacker", score: 1000 },
//   { id: 6, pseudo: "IronGamer", score: 900 },
//   { id: 7, pseudo: "LunaStrike", score: 1300 },
//   { id: 8, pseudo: "DarkSorcerer", score: 1100 },
//   { id: 9, pseudo: "NeonSamurai", score: 1600 },
//   { id: 10, pseudo: "CyberWolf", score: 800 },
//   { id: 11, pseudo: "NewPlayer", score: 500 },
//   { id: 12, pseudo: "OldMaster", score: 1800 }, 
// ];
interface leaderBoardProps {
    leaderboard: User[],
}

export default function Leaderboard({ leaderboard }: leaderBoardProps) {

    const visibleUser = leaderboard.slice(0, 10)
    return (
        <section className="leaderboard">
            <h2 className="section-title"> Leaderboard </h2>
            <ul className="leaderboard-list">


                {visibleUser.map((user: User) => {
                    return (
                        <LeaderboardListItem
                            key={user.id_user}
                            user={user}
                            ranking={user.id_user}
                        />
                    )
                })}
            </ul>
        </section>
    )
}