let products = [
{ name: "Laptop", quantity: 1 },
{ name: "Mouse", quantity: 2 }
]

let totalQuantity = products.reduce((acc , cur) => {
    return acc + cur.quantity
},0)

console.log(totalQuantity);