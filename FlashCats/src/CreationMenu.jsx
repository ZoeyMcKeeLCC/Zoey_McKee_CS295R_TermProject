/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

CreationMenu.jsx - Creation menu
React component, returns the HTML
code for a webpage to allow users
to enter in new flashcard info
and it adds it to the existing
Player object in localstorage
/*============================*/

import { useState } from 'react'
import './App.css'
import { FlashCard } from '/src/Classes/FlashCard.js'
import { useNavigate } from "react-router"
import {Navbar} from './Navbar.jsx'

//Takes in questionSet, ensures all values have been filled
function validateQuestionSet(questionSet){
  for(let i = 0; i < questionSet.length; i++){
    for(let j = 0; j < questionSet[i].length; j++){
      if(questionSet[i][j] === "" || questionSet[i][j] === undefined){
        return false
      }
    }
  }

  return true
}

//Handles when Submit button pressed, creates blank flashcard,
//copies values of playerobject and saves player in LS
function submitCardDeck(name, questionList){
  const tempCard = new FlashCard(name, questionList);
  const playerObject = JSON.parse(localStorage.getItem("player"))

  playerObject.flashcardDeck.push(tempCard)
  localStorage.setItem("player", JSON.stringify(playerObject))
  alert("Your question has been successfully saved!")
  
}

//CreationMenu core
export function CreationMenu() {
  const navigate = useNavigate();
  const [error, setError] = useState("")
  const [deckName, setDeckName] = useState("")
  const [questionList, setQuestionList] = useState([["",""],["",""],["",""]])

  //Updates the question at a given index
  const updateQuestionByIndex = (targetIndex, newValue) => {
    setQuestionList(prevItems => 
      prevItems.map((item, index) => (index === targetIndex ? [newValue,item[1]] : item))
  );
  }

  //Updates the answer at a given index
  const updateAnswerByIndex = (targetIndex, newValue) => {
    setQuestionList(prevItems => 
      prevItems.map((item, index) => (index === targetIndex ? [item[0], newValue] : item))
  );


};
  return(
    <div>
      <Navbar />
      <section className="bg-blue-300 p-1">
        <button className="bg-gray-200 text-sm p-1 m-2 h-fit justify-left mr-auto" onClick={() => {navigate('/')}}>Go Back</button>
        <h1 className="flex items-center justify-center m-2 text-xl"><strong>Create New Flashcard Deck</strong></h1>
        <form>
          <div id="header" className="flex flex-col justify-left w-1/3 m-2">
            <h3>Card Deck Title:</h3>
            <input name="name" type="text" className = "border-1" value={deckName} onChange={(e) => {setDeckName(e.target.value)}}/>
          </div>
        </form>
        <button className="bg-green-300 rounded-2xl border-2 p-1 m-1" onClick={() => {questionList.push(["", ""]); setQuestionList([...questionList])}}><strong>+</strong> Add Question</button>
      <button type="submit" className="bg-blue-600 border-2 rounded-2xl w-fit p-1" onClick={() => {validateQuestionSet(questionList) 
        ? deckName.length > 0
        ? (submitCardDeck(deckName, questionList), navigate('/'))
        : alert("You must enter name for this flash card deck!") 
        : setError("ERROR: All Question/Answer fields MUST be filled")}}>Submit Card Deck</button>      

      <p className="flex text-sm text-red-700 justify-center">{error}</p>
      </section>
        <section className = "flex flex-wrap gap-y-2 gap-x-2 justify-center">
          {/* This is where the code actually draws all the questions added to the questionList */}
            {questionList.map((_, index) => (
              <div className="flex justify-left">
                <div className="flex justify-start w-fit flex-col bg-orange-300 m-1 p-2 rounded-2xl border-2" key={index}>
                  <div name="QuestionParams" className = "m-1">
                    <div id="Button" className="flex justify-end w-full">
                      {questionList.length > 1 ? 
                      <button className="bg-red-300 rounded-2xl border-2 text-sm p-px w-fit" onClick={() =>setQuestionList( questionList.length > 1 ? questionList.filter((_, i) => i !== index) : questionList)}>X</button>
                      : <button className="bg-gray-200 text-gray-400 rounded-2xl border-2 text-sm p-px w-fit">X</button>}
                    </div>
                    <p className="">Question:</p>
                    <input className="border-1" type="text" value={questionList[index][0]} onChange={(e) => {{updateQuestionByIndex(index,e.target.value)}}}/>
                    <p className="">Answer:</p>
                    <input className="border-1" type="text" value={questionList[index][1]} onChange={(e) => {{updateAnswerByIndex(index, e.target.value)}}}/>
                  </div>
                </div>
              </div>
            ))}
        </section>
    </div>
  )
  
}

