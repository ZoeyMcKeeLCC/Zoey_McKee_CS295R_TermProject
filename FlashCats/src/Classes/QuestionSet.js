/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

QuestionSet.js - Class definition for
the QuestionSet object, used by a
FlashCard object to store an array of
Question Objects.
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

import {Question} from '/src/Classes/Question.js'

//QuestionSet object. A class held by the FlashCard that allows it to perform
//Operations on the FlashCard Array easily
export class QuestionSet{
    
    constructor(questionArray){
        this.questionArray = []
        questionArray != null && questionArray != undefined ? this.formatQuestionArray(questionArray) : this.questionArray
        this.activeQuestionArray = [...this.questionArray]
    }

    //UNUSED FUNCTION, Seeding failed to be implemented properly.
    seed(questionSetObj) {
        console.log("!!! BAD SEED !!!")
        console.log(questionSetObj)
        this.questionArray = questionSetObj.questionArray.map(questionObj => {
        console.log(questionObj)
        let question = new Question(
            questionObj.id,
            questionObj.question,
            questionObj.answer
            );

            question.seed(questionObj);

            return question;
        });

        this.activeQuestionArray = [...this.questionArray];
    }

    //UNUSED FUNCTION, Seeding failed to be implemented properly.
    iterativeSeed(questionSetObj){
        console.log("[[[ questionSetObj ]]]")
        console.log(questionSetObj)
        this.questionArray = []
        for(let i = 0; i < questionSetObj.questionArray.length; i++){
            console.log(questionSetObj)
            let tempQuestion = new Question(undefined, undefined, undefined)
            tempQuestion.seed(questionSetObj.questionArray[i])
        }
    }


    //Takes in a 2D array of [["Question","Answer"]], converts them to Question objects
    formatQuestionArray(questionArray){
        console.log("QS - Formatting Question")
        console.log(questionArray)
        for(let i = 0; i < questionArray.length; i++){
            console.log(`${(questionArray[i][0])}, ${questionArray[i][1]}`)
            this.questionArray.push(new Question(questionArray[i][0], questionArray[i][1]))
        }
    }

    //DEV FUNCTION - Auto marks a Question as correct
    answerQuestion(atIndex){
        this.activeQuestionArray[atIndex].answerCorrect()
    }

    //Adds a question to the question array from array formatted [["Question","Answer"]]
    addQuestion(questionParams){
        //Adds a new question to the questionArray
        this.questionArray.push(new Question(this,this.getNextCardId(), questionParams.question, questionParams.answer))
    }

    //Removes Question of specified Id
    removeQuestion(cardId){
        this.questionArray = this.questionArray.filter(card => card.id === cardId)
    }

    //UNUSED FUNCTION - returns a list of questions that haven't been answered yet
    unansweredQuestions(){
        const tempArray = []
        this.questionArray.forEach(question => question.wasCorrect !== true? tempArray.push(question) : tempArray)

        return tempArray
    }

    //UNUSED FUNCTION - runs check guess with input parameter of a Question at a specified index
    checkGuess(guess, atIndex){
        console.log(this.questionArray[0])
        console.log(`Guess: ${guess} atIndex: ${0}`);
        console.log(`Answer:${this.questionArray[0].answer}`);
        if(this.activeQuestionArray[0].checkGuess(guess)){
            console.log("Correct!")
            console.log(this.activeQuestionArray[0].wasCorrect)
            return true
        }
        else{
            console.log("Incorrect!")
            console.log(this.activeQuestionArray[0].wasCorrect)
            return false
        }
    }

    getNextCardId(){
        return this.questionArray[-1].id
    }

    getTotalSolved(){
        let count = 0;
        for(let i = 0; i < this.questionArray.length; i++){
            if(this.questionArray[i].wasCorrect){
                count = count + 1
            }
        }

        return count;
    }

    //UNUSED FUNCTION - Shuffles the deck by generating random values between 0 and questionArray length
    ShuffleDeck(){
        console.log(`Shuffling deck! Array Length: ${this.activeQuestionArray.length}`)
        for(let i = 0; i < this.activeQuestionArray.length*5;i++){
            let randIndexA = this.randomNum(0,this.activeQuestionArray.length);
            let randIndexB = this.randomNum(0,this.activeQuestionArray.length);
            console.log(`Index A: ${randIndexA} Index B: ${randIndexB}`);
            [this.activeQuestionArray[randIndexA], this.activeQuestionArray[randIndexB]] = [this.activeQuestionArray[randIndexB], this.activeQuestionArray[randIndexA]]
        }
        this.questionArray = [...this.questionArray];
        console.log(this.activeQuestionArray)
    }

    //Resets the active question
    resetCurrentQuestion(){
        this.activeQuestionArray[0].resetQuestion();
    }

    //Generates a random number between two values
    randomNum(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
    }

}