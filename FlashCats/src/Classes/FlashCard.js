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

    this.questionList = new QuestionSet([["",""]]);

    console.log(flashcardObj.questionList)
    this.questionList.seed(flashcardObj.questionList);

    return this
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