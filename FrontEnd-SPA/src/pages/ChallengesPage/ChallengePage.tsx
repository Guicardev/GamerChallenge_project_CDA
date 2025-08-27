
import ChallengeView from "../../components/Challenge/ChallengesView/ChallengeView";

import { useState,useEffect } from "react";
import type { Challenge, User }  from "../../utils/@types/@types";
import api from "../../utils/api";



export default function ChallengesPage() { 
    const [challengesData , setChallengesData] = useState<Challenge[]>([]) ;
   
     useEffect( ()=> {
    //fonction d'appel pour les challenges
    const fetchChallengeData= async ()=> {
      const response = await api.get('/api/challenge')
      setChallengesData(response.data)
    }
    fetchChallengeData()
    },[])

    return (
        <div>
                <ChallengeView challengesData={challengesData} title="Tous les Defis ! " viewMode="challenges-page"/>
            
        </div>
    )
}