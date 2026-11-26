import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { FlashCard } from './Classes/FlashCard.js'

function App() {
  const [count, setCount] = useState(0)
  const [deck, setDeck] = useState(new FlashCard("robert", [["What color is the sky?","red"], ["How many licks does it take to get to the center of a tootsie pop?","The world may never know!"]], 2))
  let deckQuestions = []

  return (
    <div>
      <h1>Deck</h1>
      
      <p>{deck.name}</p>
      <p>{console.log(deck)}</p>
      {deck.questionSet.questionArray.map((question) => <ul><li>{question.question}</li><li>{question.answer}</li></ul>)}
    </div>
  )
}

export default App
