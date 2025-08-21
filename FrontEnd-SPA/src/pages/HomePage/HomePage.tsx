import ChallengeView from "../../components/Challenge/ChallengesView/ChallengeView";
import Leaderboard from "../../components/Leaderboard/Leaderboard";
import { TendancesView } from "../../components/Tendances/Tendances";

import "./HomePage.scss";
function HomePage() {
  return (
    <div className="homePage">
      <div className="about-us">
        <h2>Qui somme nous ?</h2>

        <p>Lorem Ipsum......</p>

        <a href="#" className="btnVoirPlus">Voir plus</a>
      </div>

      <ChallengeView/>

      <TendancesView/>

      <Leaderboard/>
    </div>
  );
}

export default HomePage;
