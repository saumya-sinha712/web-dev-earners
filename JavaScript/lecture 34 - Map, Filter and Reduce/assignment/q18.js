let object = [
{ amount: 500 },
{ amount: 1000 },
{ amount: 750 }
]

let totalAmmount = object.reduce((acc , cur) => {
    return acc + cur.amount
},0)

console.log(totalAmmount);