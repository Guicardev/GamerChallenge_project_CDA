
import About from "../../components/About/About";
import ChallengeView from "../../components/Challenge/ChallengesView/ChallengeView";
import Leaderboard from "../../components/Leaderboard/Leaderboard";
import { TendancesView } from "../../components/Tendances/Tendances";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import "./HomePage.scss";
import type { Challenge }  from "../../utils/@types/@types";




function HomePage() {
  const [challengesData , setChallengesData] = useState<Challenge[]>([]) ;


  useEffect( ()=> {
    const fetchChallengeData= async ()=> {

      const response = await api.get('/challenge')
      console.log(response.data)
      setChallengesData(response.data)
    }
    fetchChallengeData()
  },[]) 
  return (
    <div className="homePage">
      <About/>
      
      <ChallengeView challengesData={challengesData} />

      <TendancesView/>

      <Leaderboard/>
    </div>
  );
}

export default HomePage;
