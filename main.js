let name = prompt("Enter your name");

let birthYear = Number(prompt("Enter your birth year"));

let currentYear = 2026;

let age = currentYear - birthYear;

let ageGroup;

if (age <= 12) {
    ageGroup = "Child";
}
else if (age <= 19) {
    ageGroup = "Teenager";
}
else if (age <= 59) {
    ageGroup = "Adult";
}
else {
    ageGroup = "Senior Citizen";
}

let votingStatus;

if (age >= 18) {
    votingStatus = "You are eligible to vote.";
}
else {
    votingStatus = "You are not eligible to vote yet.";
}

alert(
    "Name: " + name +
    "\nAge: " + age +
    "\nAge Group: " + ageGroup +
    "\n" + votingStatus
);