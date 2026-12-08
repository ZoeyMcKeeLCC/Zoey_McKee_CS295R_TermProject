import { FlashCard } from "/src/Classes/FlashCard.js";

export class Player{

    constructor(playerName){
        this.flashcardDeck = [];
        this.username = playerName

    }

    seed(playerObj) {
        console.log("[[[ playerObj ]]]")
        console.log(playerObj)
        this.username = playerObj.username;
        this.flashcardDeck = playerObj.flashcardDeck.map(deckObj => {

        let flashcard = new FlashCard(
            deckObj.id,
            deckObj.name,
            [["",""]]
        );

        console.log("[[[ deckObj ]]]")
        console.log(deckObj)
        flashcard.seed(playerObj.flashcardDeck);

        return flashcard;
    });
}
    iterativeSeed(playerObj){
        console.log(`SEEDING: ${playerObj.username}`)
        this.username = playerObj.username;
        this.flashcardDeck = []
        for(let i = 0; i < playerObj.flashcardDeck.length; i++){
            console.log(`SEEDING FLASHCARD:`)
            console.log(playerObj.flashcardDeck[i])
            let tempFlashcard = new FlashCard(undefined, undefined, undefined)
            tempFlashcard.seed(playerObj.flashcardDeck[i])
            this.flashcardDeck.push(playerObj.flashcardDeck[i])
        }
    }

    getDeck(id){
        return this.flashcardDeck.find(deck => deck.id === id)
    }



}