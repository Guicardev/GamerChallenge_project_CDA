import About from "../../components/About/About";
import ChallengeView from "../../components/Challenge/ChallengesView/ChallengeView";
import Leaderboard from "../../components/Leaderboard/Leaderboard";
import { TendancesView } from "../../components/Tendances/Tendances";

import "./HomePage.scss";
function HomePage() {
  return (
    <div className="homePage">
      <About/>
      
      <ChallengeView/>

      <TendancesView/>

      <Leaderboard/>
    </div>
  );
}

export default HomePage;
