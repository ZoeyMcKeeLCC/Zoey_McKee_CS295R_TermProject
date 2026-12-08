/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

Flashcard.js - Class definition for
the FlashCard object, stores a QuestionList
and specific FlashCard Deck information.
/*============================*/


/* == NOTE ABOUT CLASSES == /*

I initially tried using classes
for the entirety of this project,
but due to the way converting an object
to JSON only converts ENUMERABLE properties
to JSON, functions get left behind. Because
of this the way classes have been implemented
into this project is not ideal

/*==========================*/

import {QuestionSet} from '/src/Classes/QuestionSet.js'

export class FlashCard{
    
    constructor(name, questionList){
        this.id = this.randomNum(100000, 999999)
        this.name = name
        this.questionList = new QuestionSet(questionList)
        this.examDate = null
    }

seed(flashcardObj) {
    console.log("[[[ flashcardObj ]]]")
    console.log(flashcardObj)
    this.id = flashcardObj.id;
    this.name = flashcardObj.name;
    this.examDate = flashcardObj.examDate;

    this.questionList = new QuestionSet(undefined);

    console.log(flashcardObj.questionList)
    this.questionList.iterativeSeed(flashcardObj.questionList);
}

    answerQuestion(){
        this.questionList.answerQuestion()
    }

    checkGuess(guess){
        this.questionList.checkGuess(guess)
    }

    ShuffleDeck(){
        this.questionList.ShuffleDeck()
    }

    resetCurrentQuestion(){
        console.log("~~ RESETTING QUESTION STATUS ~~")
        this.questionList.resetCurrentQuestion()
    }

    randomNum(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
    }
}