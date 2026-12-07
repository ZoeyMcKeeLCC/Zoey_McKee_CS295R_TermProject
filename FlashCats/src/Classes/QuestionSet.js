import {Question} from '/src/Classes/Question.js'

//QuestionSet object. A class held by the FlashCard that allows it to perform
//Operations on the FlashCard Array easily
export class QuestionSet{
    
    constructor(questionArray){
        this.questionArray = []
        questionArray != null &&questionArray != undefined ? this.formatQuestionArray(questionArray) : this.questionArray
        this.activeQuestionArray = [...this.questionArray]
    }

    //Seed method. Takes in an object with QuestionSet parameters
    //and sets it's own values equal to them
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


    formatQuestionArray(questionArray){
        console.log("QS - Formatting Question")
        console.log(questionArray)
        for(let i = 0; i < questionArray.length; i++){
            console.log(`${(questionArray[i][0])}, ${questionArray[i][1]}`)
            this.questionArray.push(new Question(questionArray[i][0], questionArray[i][1]))
        }
    }

    answerQuestion(atIndex){
        this.activeQuestionArray[atIndex].answerCorrect()
    }

    addQuestion(questionParams){
        //Adds a new question to the questionArray
        this.questionArray.push(new Question(this,this.getNextCardId(), questionParams.question, questionParams.answer))
    }

    removeQuestion(cardId){
        this.questionArray = this.questionArray.filter(card => card.id === cardId)
    }

    unansweredQuestions(){
        const tempArray = []
        this.questionArray.forEach(question => question.wasCorrect !== true? tempArray.push(question) : tempArray)

        return tempArray
    }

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