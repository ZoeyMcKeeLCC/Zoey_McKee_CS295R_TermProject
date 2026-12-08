/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

QuizMenu.jsx - quiz menu
React component, returns the HTML
code for a webpage that pulls the 
Player objects flashcard deck object
out of LS and quizzes the player on
it's questions.
/*============================*/

import { useState } from 'react'
import './App.css'
import {Player} from '/src/Classes/Player.js'
import { FlashCard } from '/src/Classes/FlashCard.js'
import {QuestionSet} from '/src/Classes/QuestionSet.js'
import {Question} from '/src/Classes/Question.js'
import { useParams, useNavigate } from "react-router";
import {Navbar} from './Navbar.jsx'

function initPlayer(){
  //Pull player data from LS, create blank playerData object
  const rawData = JSON.parse(localStorage.getItem("player"))
  //Runs the seed method on the newly created Player obj to intantiate all the classes
  return rawData
}

//Returns a stylized string of 'X%'
//Where X = the percentage of questions in array amarked as correct.
function returnCorrectPercentageValue(questionArray){
  let correctQuestions = 0
  for(let i = 0; i < questionArray.length; i++){
    if(questionArray[i].wasCorrect){
      correctQuestions++
    }
  }
  return `${Math.floor((Number(correctQuestions)/Number(questionArray.length))*100)}%`
}

//Returns a stylized string of X/Y Questions Correct
//Where X = Correct questions and Y = Total questions
function returnCorrectIncorrectValues(questionArray){
  let correctQuestions = 0
  console.log("GETTING VALUES")
  console.log(questionArray)
  for(let i = 0; i < questionArray.length; i++){
    console.log(questionArray[i])
    if(questionArray[i].wasCorrect){
      correctQuestions++
    }
  }
  console.log(`correctQuestion: ${correctQuestions}`)
  return `${correctQuestions}/${questionArray.length} Question Correct`
}

//Return True/False if guess and question.answer of passed in Question obj are equal
function checkGuess(question, guess){
  console.log(`Comparing ${question.answer.toLowerCase().replace(' ','')} and ${guess.toLowerCase().replace(' ','')}`)
  if(question.answer.toLowerCase().replace(' ','') === guess.toLowerCase().replace(' ','')){
    question.wasCorrect = true
    console.log("~~~~~~~~~ QUESTION CORRECT!!! ~~~~~~~~~")
    return true
  }

  question.wasCorrect = false
  console.log("~~~~~~~~~ QUESTION INCORRECT!!! ~~~~~~~~~")
  return false
}


//Main QuizMenu core
export function QuizMenu() {
  //Pulls id from URL into deckId var
  const navigate = useNavigate(); 
  const { id } = useParams();
  const deckId = Number(id)

  //Pulls player obj from LS
  const [player, setPlayer] = useState(initPlayer())

  //Pulls the questionList of the flashcard deck from the player where it's id = the id in URL
  const selectedDeck = (player.flashcardDeck.find(deck => deck.id === deckId).questionList);

  //State var for input field
  const [input, setInput] = useState("")

  //State var for index of which question the player is on
  const [activeQuestionIndex, setActiveQuestion] = useState(0)

  return (
    <div>      
      <Navbar />
      <div className="bg-blue-300">
        <button className="bg-gray-200 text-sm p-1 m-2 h-fit justify-left mr-auto" onClick={() => {navigate('/')}}>Go Back</button>
      </div>
      <section className="text-4xl flex w-full py-12 px-4 bg-blue-300 justify-center">
        <div className ="flex justify-start">
        
          <div className = "flex flex-col gap-y-4 ">
            {console.log(selectedDeck)}
            {console.log(selectedDeck.questionArray)}
            {selectedDeck.questionArray[activeQuestionIndex] === undefined 
            ? <div>
                <p>You're all done!</p>
                <p>{returnCorrectIncorrectValues(selectedDeck.questionArray)} | {returnCorrectPercentageValue(selectedDeck.questionArray)}</p>
              </div>
            : selectedDeck.questionArray[activeQuestionIndex]?.question}
          </div>
        </div>
      </section>
      <div className="flex m-2 justify-center">
      <div className="flex flex-col">
      <div>{selectedDeck?.questionArray[activeQuestionIndex]?.wasCorrect 
        ? <p>Correct!</p>
        : selectedDeck.questionArray[activeQuestionIndex]?.wasCorrect === false 
        ? <p>Incorrect! The correct answer was {selectedDeck.questionArray[activeQuestionIndex].answer}</p>
        : <p className="invisible">Hidden</p>}
      </div>
        <div>
        {
          /*Player interaction Menu (button and input field)*/
          selectedDeck.questionArray[activeQuestionIndex]?.wasCorrect 
            ? <button className="b-1 bg-green-200 p-1 m-1" onClick={() => {setActiveQuestion(prev => prev+1), setInput("")}}>Next</button>
            : selectedDeck.questionArray[activeQuestionIndex]?.wasCorrect == false 
            ? <button className="b-1 bg-red-200 p-1 m-1" onClick={() => (setActiveQuestion(prev => prev+1))}>Next</button>
            : selectedDeck.questionArray[activeQuestionIndex] === undefined 
            ? <></>
            : selectedDeck.questionArray[activeQuestionIndex]?.wasCorrect === undefined 
            ? <div>
                <input type="text" value={input} className="border-1" onChange={(e) => {setInput(e.target.value)}} />
                <button className="b-1 bg-blue-200 p-1 m-1" onClick={() => {checkGuess(selectedDeck.questionArray[activeQuestionIndex], input); setInput("")}}>Submit!</button>
              </div>
            : <></>}
        </div>
        </div>
      </div>
  </div>
  )
}
