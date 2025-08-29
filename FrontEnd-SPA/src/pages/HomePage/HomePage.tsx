
import About from "../../components/About/About";
import ChallengeView from "../../components/Challenge/ChallengesView/ChallengeView";
import Leaderboard from "../../components/Leaderboard/Leaderboard";
import { TendancesView } from "../../components/Tendances/Tendances";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import "./HomePage.scss";
import type { Challenge,  }  from "../../utils/@types/@types";

interface User {
   id: number;
   pseudo: string;
   score: number; 
 }


function HomePage() {
  const [challengesData , setChallengesData] = useState<Challenge[]>([]) ;
  const [leaderboard , setLeaderboard] = useState<User[]>([])

  useEffect( ()=> {
    //fonction d'appel pour les challenges
    const fetchChallengeData= async ()=> {
      const response = await api.get('/api/challenge')
      setChallengesData(response.data)
    }
    //fonction d'appel pour les user
    const fetcHLeaderboard = async () => {
      const response = await api.get('/api/leaderboard')
      console.log(response);
      
      setLeaderboard(response.data)
    }
    const fetchAllData = async ()=> {
      fetchChallengeData()
      fetcHLeaderboard()
    }

    fetchAllData()
  },[]) 
  return (
    <div className="homePage">
      <About/>
      
      <ChallengeView challengesData={challengesData} limit={5} title="Top 5 des defis !" viewMode="homepage"/>

      <TendancesView challengesData={challengesData}/>

      <Leaderboard leaderboard = {leaderboard}/>
    </div>
  );
}

export default HomePage;
