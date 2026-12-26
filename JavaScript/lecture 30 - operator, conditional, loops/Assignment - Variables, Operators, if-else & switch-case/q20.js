let num1 = 20;
let num2 = 0;
let operator = "/"

switch (operator) {
    case "+":
        console.log(num1 + num2)
        break;
    case "-":
        console.log(num1 - num2)
        break;
    case "*":
        console.log(num1 * num2)
        break;
    case "/":
       if (num2 === 0) {
        console.log ("cannot divide by zero")
       } else {
        console.log(num1 / num2)
       }
        break;
    case "%":
        console.log(num1 % num2)
        break;
        default:
            console.log("invalid operator");
        
}


