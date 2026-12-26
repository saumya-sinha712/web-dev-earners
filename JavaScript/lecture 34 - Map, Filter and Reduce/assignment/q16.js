const products = ["Laptop", "Mouse", "Keyboard"]

const countProducts = products.reduce((acc,cur) => {
    return  acc + 1
},0)

console.log(countProducts);
