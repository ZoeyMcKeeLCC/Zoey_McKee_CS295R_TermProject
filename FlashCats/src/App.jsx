/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

App.jsx - Main React component,
sets up site navigation.
/*============================*/

import './App.css'
import {MainPage} from './MainPage.jsx'
import {QuizMenu} from './QuizMenu.jsx'
import {CreationMenu} from './CreationMenu.jsx'
import { BrowserRouter, Routes, Route } from "react-router"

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
