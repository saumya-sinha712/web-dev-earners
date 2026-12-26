const product = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 }
]

const 
expensiveProducts = product.filter(p => {
    
    return p.price > 1000;
  
});

console.log(expensiveProducts);