import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { FlashCard } from '/src/Classes/FlashCard.js'


function App() {
  const [count, setCount] = useState([])
  const [deck, setDeck] = useState(new FlashCard("robert", [["RED","red"], ["Blue","blue"], ["green", "green"]], 2))
  const [input, setInput] = useState("")

  return (
    <div>
      <h1>Deck</h1>
      
      <p>{deck.name}</p>
        {deck.questionSet.activeQuestionArray[0]?.wasCorrect ? 
            <p>Correct!</p>
        : deck.questionSet.activeQuestionArray[0]?.wasCorrect === false ? 
            <p>Incorrect! The correct answer was {deck.questionSet.activeQuestionArray[0].answer}</p>
        : <p className="invisible">Hidden</p>}
      <section className="w-full py-12 px-6 bg-blue-600">
        <div className = "flex flex-col gap-y-4">
          {deck.questionSet.activeQuestionArray[0] === undefined ? <p>You're all done!</p>: 
            deck.questionSet.activeQuestionArray[0]?.question}
        </div>
      </section>
        {deck.questionSet.activeQuestionArray[0] != undefined && 
          <input type="text" value={input} onChange={(e) => {setInput(e.target.value); console.log(e.target.value)}} />}
        
        {deck.questionSet.activeQuestionArray[0] != undefined && 
          deck.questionSet.activeQuestionArray[0].wasCorrect ? 
            <button className="b-1 bg-green-200" onClick={() => { deck.questionSet.popQuestion(); setCount([...count]); setInput("")}}>Next</button>: 
            <button className="b-1 bg-blue-200" onClick={() => {deck.checkGuess(input); setCount([...count])}}>Submit!</button>}
  </div>
  )
}

export default App
