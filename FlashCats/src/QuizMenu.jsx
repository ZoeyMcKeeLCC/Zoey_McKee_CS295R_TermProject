import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { FlashCard } from '/src/Classes/FlashCard.js'


export function QuizMenu() {
  const [count, setCount] = useState([])
  const [deck, setDeck] = useState(new FlashCard("robert", [["RED","red"], ["Blue","blue"], ["green", "green"]], 2))
  const [input, setInput] = useState("")
  const activeQuestion = deck.questionSet.activeQuestionArray[0];
  return (
    <div>
      <h1>Deck</h1>
      
      <p>{deck.name}</p>
        {activeQuestion?.wasCorrect ? 
            <p>Correct!</p>
        : activeQuestion?.wasCorrect === false ? 
            <p>Incorrect! The correct answer was {activeQuestion.answer}</p>
        : <p className="invisible">Hidden</p>}
      <section className="w-full py-12 px-6 bg-blue-600">
        <div className = "flex flex-col gap-y-4">
          {activeQuestion === undefined ? <p>You're all done!</p>: 
            activeQuestion?.question}
        </div>
      </section>
        {activeQuestion != undefined && 
          <input type="text" value={input} onChange={(e) => {setInput(e.target.value)}} />}
        {console.log(activeQuestion)}
        {
          activeQuestion?.wasCorrect ? 
            <button className="b-1 bg-green-200" onClick={() => {deck.popQuestion(); setCount([...count]); setInput("")}}>Next</button>
            : activeQuestion?.wasCorrect === false ? 
             <button className="b-1 bg-red-200" onClick={() => {deck.resetCurrentQuestion(); deck.ShuffleDeck(); setCount([...count]); setInput("")}}>Next</button>
            : activeQuestion === undefined ?
              <></>
            : activeQuestion?.wasCorrect === undefined ? 
            <button className="b-1 bg-blue-200" onClick={() => {deck.checkGuess(input); setCount([...count])}}>Submit!</button>: <></>}
  </div>
  )
}
