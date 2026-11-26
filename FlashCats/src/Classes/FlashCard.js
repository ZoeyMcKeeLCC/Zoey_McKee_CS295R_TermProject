import {QuestionSet} from '/src/Classes/QuestionSet.js'

export class FlashCard{
    
    constructor(name, questionSet, examDate){
        this.name = name
        this.questionSet = new QuestionSet(questionSet)
        this.examDate = examDate
    }

    answerQuestion(){
        this.questionSet.answerQuestion()
    }

    checkGuess(guess){
        this.questionSet.checkGuess(guess)
    }

}