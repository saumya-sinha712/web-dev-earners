
// let alokMarks = 46 + 56 + 23;
// let addi = 46 + 56 + 23;
// let karan = 46 + 56 + 23;
// let anu = 46 + 56 + 23;

// let productPrice = 3000;
// let discountAmmount = 3000 * 50 / 100;
// let deliveryCharge = 50;
// let totalAmmount = productPrice - discountAmmount + deliveryCharge


// totalMarks("Alok", 46, 56, 23)
// totalMarks("Addi", 24, 24, 42)
// totalMarks("Karan", 54, 23, 65)
// totalMarks("Anu", 54, 56, 23)


// function totalMarks(studentName, mathMarks, scienceMarks, sanskritMarks){
//     console.log(`${studentName} total marks : ` ,mathMarks + scienceMarks + sanskritMarks);
// }

// totalMarks("Alok", 46, 56, 23)
// totalMarks("Addi", 24, 24, 42)
// totalMarks("Karan", 54, 23, 65)
// totalMarks("Anu", 54, 56, 23)





// function greetingMsg(userName, greetings = "hii"){
//     console.log(`${greetings}, ${userName}`)
// }

// greetingMsg("Priyanshu" , "Hi")
// greetingMsg("Anshika" , "Hello")
// greetingMsg("Satyam")
// greetingMsg("Saif" , "Kemcho")

function calculator(num1, num2, operator) {
    switch (operator) {
        case "+":
            console.log(`${num1} ${operator} ${num2} =`, num1 + num2);
            break;
            case "-":
            console.log(`${num1} ${operator} ${num2} =`, num1 - num2);
    }
}

calculator(4 , 5,"-")



// function totalMarks( mathMarks, scienceMarks, sanskritMarks){
//     // console.log(mathMarks + scienceMarks + sanskritMarks);
//     return mathMarks + scienceMarks + sanskritMarks;
// }


// function calPercentage(studentName, mathMarks, scienceMarks, sanskritMarks){
//    let total = totalMarks(mathMarks , scienceMarks , sanskritMarks);
//    let percentage = (total / 300) * 100
//    console.log(`${studentName}  percentage : `,percentage);
// }

// calPercentage("Alok", 46, 56, 23)

//  let response =  calPercentage("Alok", 46, 56, 23)
// console.log(response);


// totalMarks("Alok", 46, 56, 23)
// totalMarks("Addi", 24, 24, 42)
// totalMarks("Karan", 54, 23, 65)
// totalMarks("Anu", 54, 56, 23)

// after array class
// let students = [
//     ["Alok", 46, 56, 23],
//     ["Addi", 24, 24, 42],
//     ["Karan", 54, 23, 65],
//     ["Anu", 54, 56, 23]
// ]

// for (let i = 0; i < students.length; i++) {
//     calPercentage(students[i][0], students[i][1], students[i][2], students[i][3])
// }

// fun1()
// function fun1(){
//     console.log("function declaration");
// }

// console.log(add(5, 7));
// let add = function (num1, num2) {
//     return num1 + num2
// }


// arrow function

// let add = (num1, num2) => {
//     return num1 + num2
// }
// console.log(add(5, 7));


// // syntax 1
// let add = num1 => num1 + 4;

// // syntax 2
// let add = (num1, num2) => num1 + num2;


// // syntax 3
// let add = (num1 , num2) => {
//     // something
//     // something
//     return num1 + num2
// };


// console.log(add(5,7)); 