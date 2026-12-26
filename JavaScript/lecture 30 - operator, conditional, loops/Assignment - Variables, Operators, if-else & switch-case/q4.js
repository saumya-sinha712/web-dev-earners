let Price = 400;
let quantity = 2;

let originalBill = Price * quantity;
let discountAmmount = originalBill * 10 / 100;
let finalBill = originalBill - discountAmmount;

console.log("original bill =", originalBill);
console.log("discount ammount =", discountAmmount);
console.log("final bill =", finalBill);