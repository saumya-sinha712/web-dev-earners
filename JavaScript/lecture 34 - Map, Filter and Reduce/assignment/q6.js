const products = [
{ name: "Laptop", price: 50000 },
{ name: "Mouse", price: 500 }
]

const Updatedproduct = products.map(p => {
    return{...p, instock: true}
})

console.log(Updatedproduct);
