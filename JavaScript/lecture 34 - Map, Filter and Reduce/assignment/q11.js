const user = [
   { name: "Rahul", role: "developer" },
   { name: "Priya", role: "student" }
]

const developers = user.filter(u => {
    // if(u.role === "developer"){
    //     return u
    // }

    return u.role === "developer"
})

console.log(developers);