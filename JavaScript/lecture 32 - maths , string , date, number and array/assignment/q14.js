let user = [
{ name: "Rahul", age: 20 },
{ name: "Priya", age: 22 }
]

let foundUser = user.find(function(user){
    if(user.name === "Rahul"){
        return user
    }
})

console.log(foundUser);


// let foundUser = user.find(u => u.name === "Rahul");

// console.log(foundUser);