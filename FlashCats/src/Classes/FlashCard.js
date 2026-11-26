import {QuestionSet} from '/src/Classes/QuestionSet.js'

export class FlashCard{
    
    constructor(name, questionSet, examDate){
        this.name = name
        this.questionSet = new QuestionSet(questionSet)
        this.examDate = examDate
    }

    popQuestion(){
        this.questionSet.popQuestion()
    }

    answerQuestion(){
        this.questionSet.answerQuestion()
    }

    checkGuess(guess){
        this.questionSet.checkGuess(guess)
    }

    ShuffleDeck(){
        this.questionSet.ShuffleDeck()
    }

    resetCurrentQuestion(){
        console.log("~~ RESETTING QUESTION STATUS ~~")
        this.questionSet.resetCurrentQuestion()
    }
}