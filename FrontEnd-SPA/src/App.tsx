
import Header from "./components/Header/Header.tsx";
import HomePage from "./pages/HomePage/HomePage.tsx";
import Footer from "./components/Footer/Footer.tsx";
import { Route, Routes } from "react-router-dom";
import ChallengesPage from "./pages/ChallengesPage/ChallengePage.tsx";


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/challenge" element= {<ChallengesPage/>}/>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
