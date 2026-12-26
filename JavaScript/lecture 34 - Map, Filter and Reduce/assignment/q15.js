let price = [500, 1200, 300]

let totalPrice = price.reduce((acc , cur) => {
  return acc + cur
},0)

console.log(totalPrice);