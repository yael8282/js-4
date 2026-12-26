// ב
class GameInfo{
    constructor(lesson, emoji, title, link)
    {
        this.lesson=lesson;
        this.emoji=emoji;
        this.title=title;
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
       <h2>${this.title}</h2>
       <div>${this.emoji}</div>
       <span>שיעור ${this.lesson}</span>
       <span>${this.addedAt.toLocaleDateString("he-IL")}</span>
       <a href=${this.link}>למשחק</a>
       </div>`;
    }
} 