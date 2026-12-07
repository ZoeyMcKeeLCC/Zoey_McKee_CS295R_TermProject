//Question class, acts as the object stored by the QuestionSet of the
//FlashCard obj. Holds the questions, answers, and state of each question
export class Question{
    constructor(id, question, answer){
        this.id = (id !== undefined ? id : this.randomNum(100000, 999999))
        this.question = question //Stores the flashcards question
        this.answer = answer //Stores the flash cards answer
        this.wasCorrect = undefined //A marker that tracks if the question has been solved or not. True for correct, false for wrong, undefined for not attempted
        this.everSolved = false //A marker that tells the game whether or not the question has ever been solved by the user
    }

    seed(questionObj){
        this.id = questionObj.id
        this.question = questionObj.question
        this.answer = questionObj.answer
        this.wasCorrect = questionObj.wasCorrect
        this.everSolved = questionObj.everSolved
    }

    randomNum(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
    }

    answerCorrect(){
        console.log("Auto Correct..")
        this.wasCorrect = true
        this.everSolved = true
    }

    resetQuestion(){
        console.log("Question status reset!!!")
        this.wasCorrect = undefined
    }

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