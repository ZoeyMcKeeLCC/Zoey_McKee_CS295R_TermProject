import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Player} from '/src/Classes/Player.js'
import { FlashCard } from '/src/Classes/FlashCard.js'
import {QuestionSet} from '/src/Classes/QuestionSet.js'
import {Question} from '/src/Classes/Question.js'
import { useParams } from "react-router";

function getPlayer(){
  //Pull player data from LS, create blank playerData object
  const rawData = JSON.parse(localStorage.getItem("player"))
  const playerData = new Player("New Player")
  console.log("__Player DATA__")
  console.log(playerData)
  
  console.log("__RAW DATA__")
  console.log(rawData)

  
  playerData.seed(rawData)

  console.log("!!!GET PLAYER DATA!!!")
  console.log(playerData)
  return playerData
}

export function QuizMenu() {
  const {deckId} = Number(useParams())
  const player = getPlayer()
  const [count, setCount] = useState([])
  const [selectedDeck, setSelectedDeck] = useState(new FlashCard("test", [["",""]]).seed(player.flashcardDeck.find(deck => deck.id === deckId)));
  const [input, setInput] = useState("")
  const [activeQuestionIndex, setActiveQuestion] = useState(0)
  console.log(selectedDeck)
  return (
    <div>      
      <p>{selectedDeck.name}</p>
        {selectedDeck.questionList.activeQuestionArray[activeQuestionIndex]?.wasCorrect ? 
            <p>Correct!</p>
        : selectedDeck.questionList.activeQuestionArray[activeQuestionIndex]?.wasCorrect === false ? 
            <p>Incorrect! The correct answer was {selectedDeck.questionList.activeQuestionArray[activeQuestionIndex].answer}</p>
        : <p className="invisible">Hidden</p>}
      <section className="w-full py-12 px-6 bg-blue-600">
        <div className = "flex flex-col gap-y-4">
          {console.log(selectedDeck)}
          {console.log(selectedDeck.questionList.activeQuestionArray)}
          {selectedDeck.questionList.activeQuestionArray[activeQuestionIndex] === undefined ? <p>You're all done!</p>: 
            selectedDeck.questionList.activeQuestionArray[activeQuestionIndex]?.question}
        </div>
      </section>
        {selectedDeck.questionList.activeQuestionArray[activeQuestionIndex] != undefined && 
          <input type="text" value={input} onChange={(e) => {setInput(e.target.value)}} />}
        {console.log(`activeQuestion: ${activeQuestionIndex}`)}
        {
          selectedDeck.questionList.activeQuestionArray[activeQuestionIndex]?.wasCorrect ? 
            <button className="b-1 bg-green-200" onClick={() => {setActiveQuestion(prev => prev+1)}}>Next</button>
            : selectedDeck.questionList.activeQuestionArray[activeQuestionIndex]?.wasCorrect === false ? 
             <button className="b-1 bg-red-200" onClick={() => {selectedDeck.resetCurrentQuestion(); selectedDeck.ShuffleDeck(); setCount([...count]); setInput("")}}>Next</button>
            : selectedDeck.questionList.activeQuestionArray[activeQuestionIndex] === undefined ?
              <></>
            : selectedDeck.questionList.activeQuestionArray[activeQuestionIndex]?.wasCorrect === undefined ? 
            <button className="b-1 bg-blue-200" onClick={() => {selectedDeck.checkGuess(input, activeQuestionIndex); setInput("")}}>Submit!</button>: <></>}
  </div>
  )
}
