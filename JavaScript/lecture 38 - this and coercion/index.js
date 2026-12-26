"use strict"


// let name1 = "hello"
// console.log(name1);

// let student = {
//     name : "Aman",
//     printName : function(){
//         console.log("Hii,", this.name);
//     }
// }
student.printName()

// let result = student.printName();
// student.printName()
// result()


// let student2 = {
//     name : "Pritam",
//     printName : student.printName
// }

// student2.printName


function fun1() {
    
    let name = "Fariha"

    function fun2(){
        console.log(name);
    }
    return fun2;
}

let result2 = fun1()

result2()

var a = 7;

console.log(this.a);



let nestedFunction = {
    name : "Something",
    fun: function () {
        let product = {
            printName: function () {
                const print = () => {
                        console.log(this.name);
                    }
                    print()
                }
            }
            product.printName()
    }
}

nestedFunction.fun()

function fun4(){
    let name = "something"
    let product = {
        name : "Iphone",
        printName: function () {
            const print = () => {
                console.log(this.name);
            }
            print()
        }
    }
    product.printName()
}

fun4()