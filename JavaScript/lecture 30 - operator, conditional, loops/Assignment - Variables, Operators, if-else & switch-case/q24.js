let balance = 5000;
let withdrawlAmount = 1000;

if (withdrawlAmount <= 0) {
    console.log ("invalid ammount")
} else if (withdrawlAmount > balance) {
    console.log ("insufficient ammount")
} else {
    let remaining = balance - withdrawlAmount;
    console.log ("withdraw successfull");
    console.log ("remaining ammount", remaining);
}
