import { FlashCard } from "./Flashcard";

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

    getDeck(id){
        return this.flashcardDeck.find(deck => deck.id === id)
    }



}