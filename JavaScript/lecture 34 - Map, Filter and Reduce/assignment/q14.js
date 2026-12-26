const emails = ["rahul@gmail.com", "priya@yahoo.com", "aman@gmail.com"]

const gmailAddress = emails.filter(e => {
  return e.endsWith("@gmail.com")
//   return e.includes("@gmail.com")
});

console.log(gmailAddress);