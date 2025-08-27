import type { Game } from "../../utils/@types/@types";

interface GameInfosProps {
    game: Game | null;
}

export default function GameInfos({ game }: GameInfosProps) {
    return (
        <div className="game-infos">
            {game ? (
                <>
                    <img src={game.background_image} alt={`Jaquette du jeu : ${game.name}`} />
                    <div className="game-details">
                        <h2>{game.name}</h2>
                        <p>Date de sortie : {new Date(game.release_date).toLocaleDateString()}</p>
                        <p>{game.description}</p>
                        <p>
                            Nombre de défis associés : {game.challenges?.length || 0}
                        </p>
                        {game.challenges && game.challenges.length > 0 && (
                            <a href={`/game/${game.id_game}/challenges`}>Voir les défis associés</a>
                        )}
                    </div>
                </>
            ) : (
                <p>Aucun jeu trouvé.</p>
            )}
        </div>
    );
}
