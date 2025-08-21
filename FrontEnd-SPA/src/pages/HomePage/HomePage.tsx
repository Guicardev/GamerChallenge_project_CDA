import ChallengeView from "../../components/Challenge/ChallengesView/ChallengeView";
import { TendancesView } from "../../components/Tendances/Tendances";
import "./HomePage.scss";

function HomePage() {
  return (
    <div className="homePage">
      <div className="about-us">
        <h2>Qui somme nous ?</h2>

        <p>Lorem Ipsum......</p>

        <button>Voir plus</button>
      </div>

      <ChallengeView/>

      <TendancesView/>

      
      <div className="leaderboard">
        <h2>Leaderboard</h2>
        <article>Données........</article>
      </div>
    </div>
  );
}

export default HomePage;
