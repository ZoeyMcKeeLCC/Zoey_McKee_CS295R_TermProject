/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

Question.js - Class definition for
the Question object, stores question/answer
information as well as methods for checking
guesses and other question functions.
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

//Question class, acts as the object stored by the QuestionSet of the
//FlashCard obj. Holds the questions, answers, and state of each question
export class Question{
    constructor(question, answer){
        //Not a good way of doing Ids but was the quickest one I could do given time constraints.
        this.id = this.randomNum(100000, 999999)
        this.question = question //Stores the flashcards question
        this.answer = answer //Stores the flash cards answer
        this.wasCorrect = undefined //A marker that tracks if the question has been solved or not. True for correct, false for wrong, undefined for not attempted
        this.everSolved = false //A marker that tells the game whether or not the question has ever been solved by the user
    }

    //UNUSED FUNCTION - Seeding was never implemented
    seed(questionObj){
        this.id = questionObj.id
        this.question = questionObj.question
        this.answer = questionObj.answer
        this.wasCorrect = questionObj.wasCorrect
        this.everSolved = questionObj.everSolved
    }

    //Generates a random number between two values
    randomNum(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
    }

    //DEV FUNCTION - Auto answers question as correct
    answerCorrect(){
        console.log("Auto Correct..")
        this.wasCorrect = true
        this.everSolved = true
    }

    //Resets Question options
    resetQuestion(){
        console.log("Question status reset!!!")
        this.wasCorrect = undefined
    }


    //Returns True/False depending if input var guess = question's answer
    checkGuess(guess){
        //If guess is equal to the answer...
        if(guess.toLowerCase().replace(' ','') === this.answer.toLowerCase().replace(' ','')){
            //Set the question as being answered correctly, return true
            this.wasCorrect = true
            this.everSolved = true
            return true
        }

        //Else, set question as being answer wrong, return false
        else{
            this.wasCorrect = false
            return false
        }
    }

}