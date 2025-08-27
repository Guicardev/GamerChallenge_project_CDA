import { useEffect, useState } from "react";
import ParticipationItemList from "../ParticipationItemList/ParticipationItemList";
import type { Participation } from "../../../utils/@types/@types";
import api from "../../../utils/api";

interface ParticipationListProps{
    challengeId : number
}



export default function ParticipationList({ challengeId }: ParticipationListProps) {
    const [participations , setParticipation ] = useState<Participation[]>([]);

    useEffect(()=> {
        const fetchParticipations = async ()=> {
            try {
                const response = await api.get(`/challenge/${challengeId}/participation`)
                setParticipation(response.data)
            } catch(error) {
                console.error("Erreur lors de la récupération des données des participations :", error);
            }
        }
        fetchParticipations()
    },[challengeId]) 


    return (
        <div>
            <h3>Participation</h3>
            { participations.length === 0 ? (
                <p>Aucune Participation pour ce defi</p>
            ) : (
                <ul>
                    {participations.map((participation)=> (
                        <ParticipationItemList participation = {participation} />
                    ))}
                    

                </ul>
            )}   
        </div>
    )
}