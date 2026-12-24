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

function withTitle(game, title){
    const newGame = {...game};
    newGame.title = title;
    return newGame;
}
const upgraded= withTitle(hangman, "איש תלוי משודרג")
console.log(upgraded.describe());
console.log(hangman.describe());
console.log(hangman === upgraded); // false

function printDetails(obj){
    const allData= Object.entries(obj);
    let count=0;
    for(const pair of allData){
        if(typeof(pair[1])!="function")
           { console.log(`${pair[0]} : ${pair[1]}`);
              count++;}
    }
    console.log(`יש ${count} שדות של נתונים`);
}
printDetails(hangman);
