let user = [
    
    { name: "Rahul", 
      email: "rahul@example.com",
     },
    { name: "Priya", 
      email: "priya@example.com",
     },
]

let UserNames = []
const UserNames2 = user.map((UserObject) => UserObject.name)
console.log(UserNames2);