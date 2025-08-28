import { useState } from "react"

import { searchGames } from "../../api/game"

export default function GameSearch({ selectGame }) {

    const [results, setResults] = useState([])


    const search = async (term) => {
        // 1. envoyer le terme de recherche à l'API et récupérer les résultats
        const searchResults = await searchGames(term)

        // 2. mettre les résultats en mémoire dans le composant pour provoquer un affichage
        setResults(searchResults)
    }

    return (
        <div>
            <label>
                Rechercher un jeu :
                <input type="search"
                    onInput={(event) => { search(event.target.value) }}
                />
            </label>
            <ul>
                {results.map(result => (
                    <li key={result.id} onClick={() => { selectGame(result.id) }}>
                        {result.name}
                    </li>
                ))}
            </ul>
        </div>
    )
}