var dobInput = prompt("Enter your date of birth (YYYY-MM-DD):");
var dob = new Date(dobInput);
var today = new Date();

var years = today.getFullYear() - dob.getFullYear();
var months = today.getMonth() - dob.getMonth();
var days = today.getDate() - dob.getDate();

if (days < 0) {
    months--;
    days += 30; 
}

if (months < 0) {
    years--;
    months += 12;
}

console.log("Your Age According To Your Input " , years + " years, " + months + " months, and " + days + " days");
