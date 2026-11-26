import {Question} from '/src/Classes/Question.js'

export class QuestionSet{
    
    constructor(questionArray){
        this.questionArray = []
        this.formatQuestionArray(questionArray)
        this.activeQuestionArray = [...this.questionArray]
    }

    formatQuestionArray(questionArray){
        for(let i = 0; i < questionArray.length; i++){
            console.log(`${(questionArray[i][0])}, ${questionArray[i][1]}`)
            this.questionArray.push(new Question(questionArray[i][0], questionArray[i][1]))
        }
    }

    answerQuestion(){
        this.activeQuestionArray[0].answerCorrect()
    }

    popQuestion(){
        this.activeQuestionArray.splice(0,1)
    }

    addQuestion(questionParams){
        //Adds a new question to the questionArray
        this.questionArray.push(new Question(this,this.getNextCardId(), questionParams.question, questionParams.answer))
    }

    removeQuestion(cardId){
        this.questionArray = this.questionArray.filter(card => card.id === cardId)
    }

    checkGuess(guess){
        if(this.activeQuestionArray[0].checkGuess(guess)){
            return true
        }
        else{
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

    resetCurrentQuestion(){
        this.activeQuestionArray[0].resetQuestion();
    }

    randomNum(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

}