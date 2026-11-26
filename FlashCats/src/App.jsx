import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { FlashCard } from '/src/Classes/FlashCard.js'
import {QuizMenu} from '/src/QuizMenu.jsx'


function App() {
  return(
    <div>
      <QuizMenu />
    </div>
  )
  
}

export default App
