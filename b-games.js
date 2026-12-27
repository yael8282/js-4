// ב
class GameInfo{
    constructor(title, emoji, lesson, link)
    {   
        this.title=title;
        this.emoji=emoji;
        this.lesson=lesson;
        this.link=link;
        this.addedAt=new Date();
    }
    describe(){
         return `${this.title} |  שיעור ${this.lesson} ${this.emoji}`;
    }
    isFromLesson(lesson){
        if(this.lesson===lesson)
            return true;
        return false;
    }
    card(){
       return `<div class="game-card">
       <div class="game-icon">${this.emoji}</div>
       <h2>${this.title}</h2>
       <span class="badge">שיעור ${this.lesson}</span>
       <span class="date">${this.addedAt.toLocaleDateString("he-IL")}</span>
       <a class="play" href=${this.link}>למשחק</a>
       </div>`;
    }
} 
const catalog=[
    new GameInfo("משחק ניחושים", "🔢", 1, "https://yael8282.github.io/js-1/part-c.html"),
    new GameInfo("משחק ניחושים משודרג", "🔟", 1, "https://yael8282.github.io/js-1/part-d.html"),
    new GameInfo("איש תלוי", "🔤",3 , "https://yael8282.github.io/js-3/"),
    new GameInfo("איש תלוי משודרג", "🔠",3 , "https://yael8282.github.io/js-3-2/")
];
function fromLesson(list, lesson){
    let newList=[];
    for (const l of list) {
        if(l.lesson===lesson)
           newList.push(l);
    }
    return newList;
}
function render(list, selected) {
    let cards = "";

    for (let game of list) {
        if (selected === 4 || game.isFromLesson(selected)) {
            cards += game.card();
        }
    }

    document.body.innerHTML = `
        <h1>משחקים</h1>
        <p class="subtitle">בחרי שיעור כדי לראות את המשחקים</p>

        <div class="filters">
            <button class="${selected === 1 ? "active" : ""}" onclick="showLesson(1)">שיעור 1</button>
            <button class="${selected === 3 ? "active" : ""}" onclick="showLesson(3)">שיעור 3</button>
            <button class="${selected === 4 ? "active" : ""}" onclick="showLesson(4)">הכול</button>
        </div>

         <div class="games">
            ${cards}
        </div>
    `;
}
function showLesson(n) {
    if (n === 4) {
        render(catalog, 4);
    }
    else {
        let newList = fromLesson(catalog, n);
        render(newList, n);
    }
}
render(catalog, 4);

console.log(JSON.stringify(catalog, null, 2));
const copy = JSON.parse(JSON.stringify(catalog, null, 2));
console.log(copy);
console.log(copy[0].title);
console.log(typeof copy[0].addedAt);// -התאריך נשמר כמחרוזת ולא כ Date
//console.log(copy[0].describe());// -כי כשמעתיקים אובייקט ל json נשמרים רק נתונים ולא פונקציות
const game = new GameInfo(
    copy[0].title,
    copy[0].emoji,
    copy[0].lesson,
    copy[0].link
);

console.log(game.describe());