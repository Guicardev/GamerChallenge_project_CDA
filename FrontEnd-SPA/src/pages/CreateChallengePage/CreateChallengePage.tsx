import { useState } from "react"
import { createChallenge } from "../../api/challenge"

import GameSearch from "../../components/GameSearch/GameSearch"

import "./CreateChallengePage.scss"

export default function CreateChallengePage() {

    const [challengeData, setChallengeData] = useState({
        name: '',
        description: '',
        rules_games: '',
        date_open: '',
        date_finish: '',
        game: ''
    })

    const updateSelectedGame = (gameId) => {
        setChallengeData({
            ...challengeData,
            game: gameId
        })
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        // TODO: envoyer les données du formulaire à l'API
        createChallenge(challengeData)
    }

    return (
        <>
            <div className="challengecreationpage-container">


                <h1 className="page-title">Créer un challenge</h1>
                <form className="challenge-content" onSubmit={handleSubmit}>
                    <label className="form-item">
                        <p>
                            Titre du challenge :
                        </p>
                        <input type="text"
                            value={challengeData.name}
                            onInput={(event) => { setChallengeData({ ...challengeData, name: event.target.value }) }}
                        />
                    </label>
                    <label className="form-item">
                        <p>
                            Description :
                        </p>
                        <textarea
                            value={challengeData.description}
                            onInput={(event) => { setChallengeData({ ...challengeData, description: event.target.value }) }}
                        ></textarea>
                    </label>
                    <label className="form-item">
                        <p>
                            Règles du challenge :
                        </p>
                        <textarea
                            value={challengeData.rules_games}
                            onInput={(event) => { setChallengeData({ ...challengeData, rules_games: event.target.value }) }}
                        ></textarea>
                    </label>
                    <label className="form-item">
                        <p>
                            Date de debut :
                        </p>
                        <input
                            type="date"
                            value={challengeData.date_open}
                            onInput={(event) => { setChallengeData({ ...challengeData, date_open: event.target.value }) }}
                        />
                    </label>
                    <label className="form-item">
                        <p>
                            Date de fin :
                        </p>
                        <input
                            type="date"
                            value={challengeData.date_finish}
                            onInput={(event) => { setChallengeData({ ...challengeData, date_finish: event.target.value }) }}
                        />
                    </label>
                    <div className="form-item">
                        <span>
                            Jeu du challenge :
                        </span>
                        <GameSearch selectGame={updateSelectedGame} />
                    </div>

                    <button className="validation-button" type="submit">
                        Let's go!
                    </button>
                </form>
            </div>
        </>
    )
}