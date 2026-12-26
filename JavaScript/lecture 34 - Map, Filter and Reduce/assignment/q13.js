const users = [
{ name: "Rahul", isActive: true },
{ name: "Priya", isActive: false }
]

const activeUsers = users.filter(u => {

   return u.isActive === true
    
});

console.log(activeUsers);