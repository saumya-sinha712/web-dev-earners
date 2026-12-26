let age = 24;
let numOfTickets = 2;

let totalTicketPrice ;



if (age < 0){
    console.log ("invalid age")
}else if (age < 12) {
  totalTicketPrice = 100 * numOfTickets
} else if (age >= 12 || age <= 59) {
 totalTicketPrice = 200 * numOfTickets
} else if (age >= 60) {
   totalTicketPrice = 120 * numOfTickets
}


console.log("total", totalTicketPrice)


