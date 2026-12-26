
// let product1 = [56584, 4.5, 75,"iphone"]

// console.log(product1[0]);
// console.log(typeof product1);

// let product2 = {
    
//     price : 50923,
//     avgRating : 4.5,
//     totalRevies : 75,
//     discount : 20,
//     productName : "iphone 20 pro max",
//     printProductName : function(){
//         console.log(this.productName);
//         return "342324"
//     },
//     printDiscount(){
//         console.log(this.discount);
//     }
// }

// let res = product2.printProductName()
// console.log(res);
// product2.printDiscount()


// console.log(Object.keys(product2));
// console.log(Object.values(product2));
// console.log(Object.entries(product2));


// for( value of product1){
//     console.log(value)
// }


// for( let i = 0 ; i<product1.length ; i++){
//     console.log(product1[i]);
// }

// product1.forEach(function(value , index){
//  console.log(value , index)
// })



// let Math2 = {
//     abs(){

//     },
//     ceil(){

//     },
//      floor(){

//      }
// }



// product2.first-name   // error
// product2["first-name"]

// Math2.abs()






// function b(fun){
//     console.log("b");
//     console.log(fun);
//     fun()
// }


// let a = function (){
//     console.log("a");
// }

// b(a)


// for (value in product2){
//     console.log(product2[value]);
// }


// destructing

// let product1 = [56584, 4.5, 75,"iphone"]

// const [name, price, c, d] = ["iphone",56584, 4.5, 75,]
// console.log(price);


let product2 = {
    
    price : 50923,
    avgRating : 4.5,
    totalRevies : 75,
    discount : 20,
    productName : "iphone 25",
    variants : ["pro", "base","pro max"],
    manufactureDetail : {
        city :"Dhampur",
        state : "up",
        country : "India"
    },
    printProductName : function(){
        console.log(this.productName);
        return "342324"
    },
    printDiscount(){
        console.log(this.discount);
    }
}

// let {price , printDiscount , avgRating} = product2 

// console.log(price ,printDiscount, avgRating);

for ([key ,value] of Object.entries(product2)) {
    console.log(key , value);
}



// let product1 = [56584, 4.5, 75,"iphone"]

// const [n, p ] = ["iphone",56584, 4.5, 75,]


let arr = [53, 15, 626, 7, 43, 57, 23, 54, 752, 43]

// console.log(arr);
// console.log(...arr);

// console.log(Math.min(...arr));

let a = [1 , 2]
let b = [3 , 4]

let c = [...a , ...b] // array merging by spread operator
// console.log(...c);
//Math.max()



let product1 = [56584, 4.5, 75,"iphone"]

const [n, p, ...hello ] = ["iphone",56584, 4.5, 75,]

console.log(hello);


function add(...numbers){
  let total = 0;
  for (value of numbers) {
    total += value
  }
  return total;
}

// console.log(add(4 , 5, 2546, 254, 2));


let {manufactureDetail , ...userKeLiyeDetail } = product2

console.log(userKeLiyeDetail);

