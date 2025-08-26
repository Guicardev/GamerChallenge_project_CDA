import TendancesCard from "./TendancesCard/TendancesCard";
import "./Tendances.scss"
import type { Challenge, User } from "../../utils/@types/@types";


interface TendancesViewProps {
  challengesData: Challenge[];
}


export function TendancesView({ challengesData }: TendancesViewProps) {
    const visibleChallenges = challengesData.slice(0, 5)
    return (

        <div className="tendance-wrapper">

            <h2 className="section-title">Tendances</h2>
            <li className="tendance-grid">

                {visibleChallenges.map((challenge) => {
                    const user:User = challenge.created_by;
                    return (
                        <TendancesCard
                            key={challenge.id_challenge.toString()}
                            challenge={challenge }
                            user={user}
                        />
                    );
                })}
            </li>
            <a href="#" className="btnVoirPlus">Voir plus</a>
        </div>
    )
}

