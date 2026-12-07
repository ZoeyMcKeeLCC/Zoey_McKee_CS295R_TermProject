import { useState } from 'react'
import './App.css'
import { FlashCard } from '/src/Classes/FlashCard.js'
import {QuizMenu} from '/src/QuizMenu.jsx'
import {CreationMenu} from '/src/CreationMenu.jsx'
import {Player} from '/src/Classes/Player.js'
import { useNavigate } from "react-router"

function savePlayer(player){
    localStorage.setItem("player", JSON.stringify(player))
}

export function MainPage() {
  const navigate = useNavigate(); 
  const [quizSelected, setQuizSelected] = useState(138273)
  const test = new Player("test")
  const player = (localStorage.getItem("player") !== undefined && localStorage.getItem("player") !== null ? JSON.parse(localStorage.getItem("player")) : new Player("Robert"));
  console.log("~~~~~~~~~~ PLAYER OBJECT ~~~~~~~~~~~~~")
  console.log(player)
  console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~")
  savePlayer(player);
  return(
    <div>
      <div>
        <h1>Welcome back, {player.username}</h1>
      </div>
      <div>
          <button className="bg-red-300 rounded-2xl border-2 text-sm p-px w-fit" onClick={() => navigate(`/create`)}>Add New FLashcard Deck!</button>
        <h2>Your Flashcards</h2>
        <div className="flex bg-gray-200">
          {player.flashcardDeck.map((item, index) => (
                          <div key={player.flashcardDeck[index].id} className="flex justify-left">
                <div className="flex justify-start flex-col bg-orange-300 m-1 p-2 rounded-2xl border-2 w-64" onClick={() => {setQuizSelected(player.flashcardDeck[index].id); navigate(`/quiz/${quizSelected}`)}} key={index}>
                  <div name="Flashcard" className = "m-1">
                    {}
                    <p className="font-bold text-l">{(player.flashcardDeck[index].name.length < 20 ?player.flashcardDeck[index].name : `${player.flashcardDeck[index].name.slice(0,20)}..`)}</p>
                    <p className="">{player.flashcardDeck[index].questionList.questionArray.length} {player.flashcardDeck[index].questionList.questionArray.length === 1 ? "Question" : "Questions"}</p>
                  </div>
                </div>
              </div>

          ))}
        </div>
      </div>      
    </div>
  )
  
}
