import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "..pages/HomePage"
import ChallengesPage from "../pages/ChallengesPage"

function AppRouter () {
    return (
        <BrowserRouter>
            <Routes>
            {/* Pour la HomePage */}
            <Route path="/" element ={<HomePage/>} />

             {/* Page des Challenges */}
        <Route path="/challenges" element={<ChallengesPage />} />


            </Routes>
        </BrowserRouter>
        
    ) ; 
} 

export default AppRouter; 