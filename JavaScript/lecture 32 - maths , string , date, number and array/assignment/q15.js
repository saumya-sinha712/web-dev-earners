let user = [
{ name: "Rahul", age: 20 },
{ name: "Priya", age: 22 }
]

let output = user.findIndex(function(user){
    return user.name === "Priya"
});

console.log(output);