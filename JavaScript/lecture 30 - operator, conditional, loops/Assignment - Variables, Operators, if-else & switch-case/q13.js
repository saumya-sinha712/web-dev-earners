


// if (percentage<0 || percentage>100) {
//     console.log("invalid")
// } else if (percentage>=90) {
//     console.log("A")
// } else if (percentage>=80) {
//     console.log("B")
// } else if (percentage>=70 ) {
//     console.log("C")
// } else if (percentage>=60 ) {
//     console.log("D")
// } else if (percentage>=40 ) {
//     console.log("E")
// } else {
//     console.log ("F")
// }
let percentage = 93


if (percentage<0 || percentage>100) {
    console.log("invalid")
} else if (percentage>=90 && percentage<=100) {
    console.log("A")
} else if (percentage>=80 && percentage<=89) {
    console.log("B")
} else if (percentage>=70 && percentage<=79) {
    console.log("C")
} else if (percentage>=60 && percentage<=69) {
    console.log("D")
} else if (percentage>=40 && percentage<=59 ) {
    console.log("E")
} else {
    console.log ("F")
}