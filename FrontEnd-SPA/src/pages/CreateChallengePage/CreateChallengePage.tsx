import { useState } from "react"
import { createChallenge } from "../../api/challenge"

export default function CreateChallengePage() {

    const [challengeData, setChallengeData] = useState({
        name: '',
        description: '',
        rules_games: '',
        date_open: '',
        date_finish: ''
    })

    const handleSubmit = (event) => {
        event.preventDefault()
        
        // TODO: envoyer les données du formulaire à l'API
        createChallenge(challengeData)
    }

    return (
        <>
            <h1>Créer un challenge</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Titre du challenge :
                    <input type="text"
                        value={challengeData.name}
                        onInput={(event) => { setChallengeData({...challengeData, name: event.target.value}) }}
                    />
                </label>
                <label >
                    Description :
                    <textarea
                        value={challengeData.description}
                        onInput={(event) => { setChallengeData({...challengeData, description: event.target.value}) }}
                    ></textarea> 
                </label>
                <label>
                    Règles du challenge :
                    <textarea 
                        value={challengeData.rules_games}
                        onInput={(event) => { setChallengeData({...challengeData, rules_games: event.target.value}) }}
                    ></textarea>
                </label>
                <label>
                    date de debut :
                    <input
                        type="date"
                        value={challengeData.date_open}
                        onInput={(event) => { setChallengeData({...challengeData, date_open: event.target.value}) }}
                    />
                </label>
                <label>
                    Date de fin :
                    <input
                        type="date"
                        value={challengeData.date_finish}
                        onInput={(event) => { setChallengeData({...challengeData, date_finish: event.target.value}) }}
                    />
                </label>

                <button type="submit">
                    Let's go!
                </button>
            </form>
        </>
    )
}