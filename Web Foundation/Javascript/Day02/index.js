// null, undefined, "", 0
// -> 0, NaN, a real number when checking Number()

// prompt
// alert -> show positive or negative

// const userInput = "a";

// const enteredNum = +userInput;

// if (!enteredNum) {
//   console.log("not a number");
//   return;
// }

// if (enteredNum > 0) {
//   console.log("positive");
//   return;
// }

// console.log("negative");

// const passingScore = +prompt("Enter the required score to pass");

// const scoreUnit1 = +prompt("Enter the score for unit 1: ");
// const scoreUnit2 = +prompt("Enter the score for unit 2: ");
// const scoreUnit3 = +prompt("Enter the score for unit 3: ");

// const priorityRegion = +prompt("Enter your region (Region 1, 2, 3): ");
// let priorityScore = 0;

// if (scoreUnit1 === 0 || scoreUnit2 === 0 || scoreUnit3 === 0) {
//   alert("Failed because one or more units not pass a failing score: 0");
// } else {
//   switch (priorityRegion) {
//     case 1:
//       priorityScore = 2.5;
//       break;
//     case 2:
//       priorityScore = 1.5;
//       break;
//     case 3:
//       priorityScore = 1;
//       break;
//     default:
//       alert("Invalid input region");
//       break;
//   }
//   const totalScore = scoreUnit1 + scoreUnit2 + scoreUnit3 + priorityScore;
//   alert(
//     totalScore >= passingScore
//       ? `You pass with ${totalScore} > ${passingScore}`
//       : `You failed because not meeting the requirements. ${totalScore} < ${passingScore}`
//   );
// }

const choices = ["rock", "paper", "scissors"];
let personChoice = prompt("Choose: rock, paper, scissors");

while (
  personChoice !== "rock" &&
  personChoice !== "paper" &&
  personChoice !== "scissors"
) {
  personChoice = prompt("Choose: rock, paper, scissors");
}

const computerChoice = choices[Math.floor(Math.random() * choices.length)];

if (personChoice === computerChoice) {
  alert(`
  Person chose: ${personChoice} 
  Computer chose: ${computerChoice}
  Result: TIE`);
} else if (
  (personChoice === "rock" && computerChoice === "scissors") ||
  (personChoice === "paper" && computerChoice === "rock") ||
  (personChoice === "scissors" && computerChoice === "paper")
) {
  alert(`
  Person chose: ${personChoice} 
  Computer chose: ${computerChoice}
  Result: PERSON WINS`);
} else {
  alert(`
  Person chose: ${personChoice} 
  Computer chose: ${computerChoice}
  Result: COMPUTER WINS`);
}
