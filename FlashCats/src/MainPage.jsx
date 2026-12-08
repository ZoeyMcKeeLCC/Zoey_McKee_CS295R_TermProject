/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

MainPage.jsx - Home page React
component, displays all the user's
flashcard decks and allows them 
to enter the quiz menu and create new ones
/*============================*/

import './App.css'
import {Player} from '/src/Classes/Player.js'
import { useNavigate } from "react-router"
import {Navbar} from './Navbar.jsx'

//Saves player Object to Local Storage
function savePlayer(player){
    localStorage.setItem("player", JSON.stringify(player))
}

//MainPage core function, returns html code for the home page
export function MainPage() {
  const navigate = useNavigate();

  //Tries to pull the player object down from LS, if it can't it creates a new one and saves it to LS.
  const player = (localStorage.getItem("player") !== undefined && localStorage.getItem("player") !== null ? JSON.parse(localStorage.getItem("player")) : new Player("User"));
  savePlayer(player);
  return(
    <div>
      <Navbar />
      {/* Title Bar */}
      <div div="flex justify-right">
        <h1 className="font-bold text-3xl select-none m-2">Welcome back, {player.username}</h1>
        </div>
      <div>
        <h2 className = "font-bold m-1">Your Flashcards</h2>
        <button className="bg-red-300 rounded-2xl border-2 text-sm w-fit p-1 m-1" onClick={() => navigate(`/create`)}>Add New Flashcard Deck!</button>
        <div className="flex bg-gray-200 min-h-[70svh] rounded-2xl m-2">
          <div className="flex flex-wrap gap-y-2 gap-x-2 justify-center">
            {/*Flash Card Deck list*/}
            {player.flashcardDeck.length < 1 
            ? <div className="flex justify-center m-4">Click `Add New Flashcard Deck` button to start making your first deck!</div>
            : player.flashcardDeck.map((_, index) => (
              <div key={player.flashcardDeck[index].id} className="flex justify-left">
                <div className="flex justify-start flex-col bg-orange-300 m-1 p-2 rounded-2xl border-2 w-64 h-[20svh]" onClick={() => {navigate(`/quiz/${player.flashcardDeck[index].id}`)}}  key={index}>
                {/* Delete Button - UNFINISHED */}
                <button className="bg-red-300 rounded-2xl border-2 text-sm p-px w-fit select-none" onClick={() => 
                  confirm(`Are you sure you want to delete the flashcard Deck ${player.flashcardDeck[index]}?`)
                  ? (player.flashCardDeck = [...player.flashCardDeck.splice(0,index), ...player.flashCardDeck.splice(index,player.flashCardDeck.length)], savePlayer(player))
                  : player.flashcardDeck
                  }>X</button>
                  <div name="Flashcard" className = "m-1">
                    <p className="font-bold text-l">{(player.flashcardDeck[index].name.length < 20 ?player.flashcardDeck[index].name : `${player.flashcardDeck[index].name.slice(0,20)}..`)}</p>
                    <p className="">{player.flashcardDeck[index].questionList.questionArray.length} {player.flashcardDeck[index].questionList.questionArray.length === 1 ? "Question" : "Questions"}</p>
                  </div>
                </div>
            </div>
          ))}
          </div>
        </div>
      </div>      
    </div>
  )
  
}
