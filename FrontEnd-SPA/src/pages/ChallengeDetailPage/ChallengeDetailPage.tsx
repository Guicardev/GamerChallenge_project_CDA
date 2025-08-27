import { useEffect, useState } from "react";
import ChallengeDetails from "../../components/ChallengeDetails/ChallengeDetails";
import GameInfos from "../../components/GameInfos/GameInfo";
import ParticipationList from "../../components/Participation/ParticipationList/ParticpationList";
import type { Challenge, Game } from "../../utils/@types/@types";
import api from "../../utils/api";
import { useParams } from "react-router-dom";

export default function ChallengeDetailPage() {
    const { id } = useParams<{ id: string }>()
    const [challenge, setChallenge] = useState<Challenge | null >(null);
    const [gameData, setGameData] = useState<Game | null>(null)

    useEffect(() => {

        const fetchData = async () => {

            try {
                const challengeResponse = await api.get(`/api/challenge/${id}`);
                setChallenge(challengeResponse.data)

                if (challengeResponse.data.id_games) {
                    const gameResponse = await api.get(`/game/${challengeResponse.data.id_games}`)
                    setGameData(gameResponse.data)
                }
            } catch (error) {
                console.error("Erreur : Données non recuperées :", error)
            };

        }
        fetchData()
    }, [id]);



    return (
        <div>
            <GameInfos game = {gameData}/>
            <ChallengeDetails challenge = {challenge}/>
            <ParticipationList challengeId = {challenge?.id_challenge}/>
        </div>
    )
}