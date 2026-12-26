// let cart = [{ name: "apple", category: "fruit" }, { name: "mango", category: "fruit"}]

// const result = cart.filter(item => {
//     if (item.category === "fruit"){
//         return item
//     }
// })

// console.log(result);

const product = [
    { name: "Laptop", inStock: true }
    ,{ name: "Mouse", inStock: false }
]

const inStockProducts = product.filter(object => {
    if (object.inStock === true) {
        return object
    }
})


console.log(inStockProducts);