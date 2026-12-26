let cart = [
{ name: "Mouse", price: 500, quantity: 2 },
{ name: "Keyboard", price: 1000, quantity: 1 }
]

let  FinalCart = cart.reduce((acc , cur) => {
    return acc + cur.price * cur.quantity
},0)

console.log(FinalCart);