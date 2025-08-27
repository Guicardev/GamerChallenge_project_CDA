
import Header from "./components/Header/Header.tsx";
import HomePage from "./pages/HomePage/HomePage.tsx";
import Footer from "./components/Footer/Footer.tsx";
import { Route, Routes } from "react-router-dom";
import ChallengesPage from "./pages/ChallengesPage/ChallengePage.tsx";
import ChallengeDetailPage from "./pages/ChallengeDetailPage/ChallengeDetailPage.tsx";
import CreateChallengePage from "./pages/CreateChallengePage/CreateChallengePage.tsx";
import { AuthProvider } from "./context/UserContext";


function App() {
  return (
    <>
      <AuthProvider>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/challenge" element= {<ChallengesPage/>}/>
          <Route path="/challenge/:id" element= {<ChallengeDetailPage/>}/>
          <Route path="/challenge/new" element= {<CreateChallengePage/>}/>
        </Routes>
        <Footer />
      </AuthProvider>
    </>
  );
}

export default App;
