import type { Challenge } from "../../utils/@types/@types"


interface ChallengeDetailsProps {
    challenge : Challenge | null ;
}



export default function ChallengeDetails({challenge}:ChallengeDetailsProps) {
    return (
        <div>
            {/*Vote du challenge*/}
            { challenge? (
                <>
                <h2>{challenge.name}</h2>
                <p>{challenge.description}</p>
                <p>Statut : {challenge.status.name}</p>
                <p>Créé par : {challenge.created_by.pseudo}</p>
                <p>Date de début : {new Date(challenge.date_open).toLocaleDateString()}</p>
                <p>Date de fin : {new Date(challenge.date_finish).toLocaleDateString()}</p>
                </>
            ):(
                <p>Pas de challenge selectionné</p>
            )} 
        </div>
    )
}