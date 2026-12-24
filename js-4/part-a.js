// א
const hangman={
    title: "איש תלוי",
    lesson: 3,
    emoji:"🔤",
    plays: 0,
    describe(){
         return `${this.title} |  שיעור ${this.lesson} ${this.emoji}`;
    }, 
    play(){
        this.plays+=1;
        return this.plays;
    }
}
console.log(hangman.describe());
hangman.play();
console.log(hangman.play());
