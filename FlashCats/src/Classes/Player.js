/*============================/*
12/7/2026
Code written by: Zoey McKee
AI Policy: Chatgpy and Claude were, 
used to generate code examples.

Player.js - Class definition for
the Player object, stores player info
as well as an array of FlashCard decks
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