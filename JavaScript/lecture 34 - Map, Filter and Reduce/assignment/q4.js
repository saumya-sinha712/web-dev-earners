let productPrices = [100, 200, 30]



// for(value of productPrices){
//     let increasedPrices = value * 10 / 100
//     increasedPrices.push(value + increasedPrices) // 10% discount
//     increasedPrices.push(value * 0.9) // 10% discount
// }

const increasedPrices = productPrices.map((price) => Math.round (price * 1.1));
console.log(increasedPrices);