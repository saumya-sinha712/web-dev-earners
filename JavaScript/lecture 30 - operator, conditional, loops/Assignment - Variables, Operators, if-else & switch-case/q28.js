let balance = 235;
let withdrawAmmount = 235;
let deposite = 300;
let choice = "3"


switch (choice) {
    case 1:
        console.log("check Balance =", balance);
        break;
    case 2:
        if (deposite > 0) {
            balance += deposite;
            console.log("Money deposited successfully");        
            console.log("New balance", balance)
        } else {
            console.log("invalid deposit ammount")
        }
        break;
    case 3:
        if (withdrawAmmount <= 0) {
            console.log("invalid withdraw ammount")
        } else if (withdrawAmmount > balance) {
            console.log("Insufficient Balance");
        } else {
            let remaining = balance - withdrawAmmount;
            console.log("Withdraw successfull")
            console.log("Remaing ammount", remaining)
        }
    case 4:m 
        console.log("Thanks for using the ATM");
        break;
    default:
        console.log("Invalid choice") 
}