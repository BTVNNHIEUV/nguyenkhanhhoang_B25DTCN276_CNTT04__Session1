let Bookname = prompt(`Book name: `);
let Authorname = prompt(`Author name: `);
let Releasedate = prompt(`Release date: `);
let Bookprice = prompt(`Book price: `);
let Stock = prompt(`Amount to stock: `);

Authorname = Authorname.toUpperCase();
Bookname = Bookname.toUpperCase();
Authorname = Authorname.toUpperCase();
Authorname = Authorname.replaceAll(" ","");
let Fix = Authorname.slice(0,3);
let Random = Math.floor(Math.random()*1000) +1;
let Hint = Math.floor(Math.random() *10) +1;

console.log("--- PHIẾU NHẬP KHO ---")
console.log("Book ID: " + Fix + Releasedate + "-" + Random);
console.log("Book name: " + Bookname);
console.log("Author name: " + Authorname);
console.log("Release year: " + Releasedate);
console.log(`Book age: ${2026 - Releasedate}`);
console.log("Book price: " + Bookprice + " VNĐ");
console.log("Where to look: " + "Top shelf " + Hint);