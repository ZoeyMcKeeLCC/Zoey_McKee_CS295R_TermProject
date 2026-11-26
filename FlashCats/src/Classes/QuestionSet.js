import {Question} from '/src/Classes/Question.js'

export class QuestionSet{
    
    constructor(questionArray){
        this.questionArray = []
        this.formatQuestionArray(questionArray)
    }

    formatQuestionArray(questionArray){
        for(let i = 0; i < questionArray.length; i++){
            console.log(`${(questionArray[i][0])}, ${questionArray[i][1]}`)
            this.questionArray.push(new Question(questionArray[i][0], questionArray[i][1]))
        }
    }

    addQuestion(questionParams){
        //Adds a new question to the questionArray
        this.questionArray.push(new Question(this,this.getNextCardId(), questionParams.question, questionParams.answer))
    }

    removeQuestion(cardId){
        this.questionArray = this.questionArray.filter(card => card.id === cardId)
    }

    checkGuess(guess){
        if(this.tempQuestionArray[0].CheckGuess(guess)){
            this.tempQuestionArray.splice(0,1)
            return true
        }
        else{
            this.ShuffleDeck()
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

    ShuffleDeck(){
        //Performs this operation to ensure that the first card of the deck always gets shuffled
        [this.questionArray[0], this.questionArray[this.questionArray.length - 1]] = [this.questionArray[this.questionArray.length - 1], this.questionArray[0]]
        for(let i = 0; i<this.questionArray.length*5;i++){
            let randIndexA = this.randomNum(0,this.questionArray.length - 1);
            let randIndexB = this.randomNum(0,this.questionArray.length - 1);
            [this.questionArray[randIndexA], this.questionArray[randIndexB]] = [this.questionArray[randIndexB], this.questionArray[randIndexA]]
        }
    }

    randomNum(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

}