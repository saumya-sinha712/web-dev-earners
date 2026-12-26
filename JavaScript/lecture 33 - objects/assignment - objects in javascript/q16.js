const user = {
    name: "nishant",
    email: "nishant@example.com",
    role : "student",
    isLoggedIn: true
}

// const newUser = user  // galat tareeka

const newUser = {...user , role : "developer"} // using spread operator

console.log("user" , user);

console.log("user" , user);
console.log("newUser,newUser");