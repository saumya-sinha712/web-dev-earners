let tech = ["HTML", "CSS", "JavaScript"]

let techString = tech.reduce((acc , cur) => {
    return acc + "," + cur
})

console.log(techString);