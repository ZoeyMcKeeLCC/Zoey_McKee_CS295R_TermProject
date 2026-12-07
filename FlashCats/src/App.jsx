import './App.css'
import {MainPage} from './MainPage.jsx'
import {QuizMenu} from './QuizMenu.jsx'
import {CreationMenu} from './CreationMenu.jsx'
import { BrowserRouter, Routes, Route, useNavigate } from "react-router"

function savePlayer(player){
    localStorage.setItem("player", JSON.stringify(player))
}

function App() {
  return(
  <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/quiz/:id" element={<QuizMenu />} />
        <Route path="/create" element={<CreationMenu />} />
      </Routes>
    </BrowserRouter>
  )
  
}

export default App
