// ג - מצאי את השגיאות
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  describe() {
    // היה חסר למחיר את המילה this
    return "המחיר: " + this.price;
  }
}
const item = {
  price: 12,
  amount: 3,
  // אי אפשר להשתמש בפונקציית חץ (והיא גם לא מכירה את this)
  total(){ return this.price * this.amount
  }
};
// היה חסר את המילה new 
const bread = new Product("חלה", 12);
// שווה מצביע לאותו אחד, ולכן היה צריל לעשות העתקה בעזרת השלוש נקודות
const sale ={... bread};
sale.price = 10;
const text = JSON.stringify(bread);
const data = JSON.parse(text);

console.log(bread.describe());
console.log(item.total());
console.log(bread.price);
console.log(sale.price);
const d = new Product(
    text[0].name,
    text[0].price=12
);
// json לא שומר פונקציות ולכן היתה שגיאה
console.log(d.describe());