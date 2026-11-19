/* ── Variables ── */

// let js = "amazing";

// console.log(41 + 2 + 2 - 11);

// console.log("Vrund");
// console.log(23);

// let firstName = "Vrund";

// console.log(firstName);
// console.log(firstName);

// let vrundPatel = "VP";
// let $function = 27;

// let person = "Vrund";
// let PI = 3.1415;

// let myFirstJob = "Coder";

// console.log(myFirstJob);

// /* ── Data Types ── */

// let javascriptIsFun = true;

// console.log(javascriptIsFun);
// console.log(typeof javascriptIsFun);

// javascriptIsFun = "YES!";

// console.log(typeof javascriptIsFun);

// let year;

// console.log(year);
// console.log(typeof year);

// year = 1991;

// console.log(typeof year);

// console.log(typeof null);

/* ── let, const and var ── */

// let age = 30;
// age = 31;

// const birthYear = 1991;

// birthYear = 1990;
// const job;

// var job = "programmer";
// job = "teacher";

// lastName = "Patel";

// console.log(lastName);

/* ── Basic Operators ── */

// Math operators

// const now = 2037;

// const ageVrund = now - 2005;
// const ageBansi = now - 2018;

// console.log(ageVrund, ageBansi);

// console.log(ageVrund * 2, ageVrund / 10, 2 ** 3);

// 2 ** 3 = 2 * 2 * 2

// const firstName = "Vrund";
// const lastName = "Patel";

// console.log(firstName + " " + lastName);

// // Assignment operators

// let x = 10 + 5;

// x += 10;
// x *= 4;
// x++;
// x--;
// x--;

// console.log(x);

// // Comparison operators

// console.log(ageVrund > ageBansi);
// console.log(ageBansi >= 18);

// const isFullAge = ageBansi >= 18;

// console.log(now - 2005 > now - 2018);

// /* ── Operator Precedence ── */

// const now = 2037;

// const ageVrund = now - 2005;
// const ageBansi = now - 2018;

// console.log(now - 2005 > now - 2018);

// let x, y;

// x = y = 25 - 10 - 5;

// console.log(x, y);

// const averageAge = (ageVrund + ageBansi) / 2;

// console.log(ageVrund, ageBansi, averageAge);

/* ── Coding Challenge #1 ── */

/*
Compare the BMI of Vrund and Prince.

BMI = mass / height ** 2

1. Store both people's mass and height.
2. Calculate their BMIs.
3. Create a boolean variable 'vrundHigherBMI'.

TEST DATA 1:
Vrund: 78 kg, 1.69 m
Prince: 92 kg, 1.95 m

TEST DATA 2:
Vrund: 95 kg, 1.88 m
Prince: 85 kg, 1.76 m
*/

/*
const massVrund = 78;
const heightVrund = 1.69;

const massPrince = 92;
const heightPrince = 1.95;

const massVrund = 95;
const heightVrund = 1.88;

const massPrince = 85;
const heightPrince = 1.76;

const BMIVrund = massVrund / heightVrund ** 2;
const BMIPrince = massPrince / (heightPrince * heightPrince);

const vrundHigherBMI = BMIVrund > BMIPrince;

console.log(BMIVrund, BMIPrince, vrundHigherBMI);
*/

/* ── Strings and Template Literals ── */

// const firstName = "Vrund";
// const job = "teacher";
// const birthYear = 2005;
// const year = 2037;

// const vrund =
//   "I'm " + firstName + ", a " + (year - birthYear) + " year old " + job + "!";

// console.log(vrund);

// const vrundNew = `I'm ${firstName}, a ${year - birthYear} year old ${job}!`;

// console.log(vrundNew);

// console.log(`Just a regular string...`);

// console.log(
//   "String with \n\
// multiple \n\
// lines",
// );

// console.log(`String
// multiple
// lines`);

// /* ── if / else Statements ── */

// {
//   const age = 15;

//   if (age >= 18) {
//     console.log("Bansi can start driving license 🚗");
//   } else {
//     const yearsLeft = 18 - age;

//     console.log(`Bansi is too young. Wait another ${yearsLeft} years :)`);
//   }
// }

// const birthYear = 2012;

// let century;

// if (birthYear <= 2000) {
//   century = 20;
// } else {
//   century = 21;
// }

// console.log(century);

/* ── Coding Challenge #2 ── */

/*
Compare Vrund's and Prince's BMIs.

1. Print who has the higher BMI.
2. Include both BMI values using template literals.
3. Use an if/else statement.
*/

/*
const massVrund = 78;
const heightVrund = 1.69;

const massPrince = 92;
const heightPrince = 1.95;

// Alternative test data
// const massVrund = 95;
// const heightVrund = 1.88;
// const massPrince = 85;
// const heightPrince = 1.76;

const BMIVrund = massVrund / heightVrund ** 2;
const BMIPrince = massPrince / (heightPrince * heightPrince);

console.log(BMIVrund, BMIPrince);

if (BMIVrund > BMIPrince) {
  console.log(`Vrund's BMI (${BMIVrund}) is higher than Prince's (${BMIPrince})!`);
} else {
  console.log(`Prince's BMI (${BMIPrince}) is higher than Vrund's (${BMIVrund})!`);
}
*/

/* ── Type Conversion and Coercion ── */

// Type conversion

// const inputYear = "1991";

// console.log(Number(inputYear), inputYear);
// console.log(Number(inputYear) + 18);

// console.log(Number("Vrund"));
// console.log(typeof NaN);

// console.log(String(23), 23);

// // Type coercion

// console.log("I am " + 23 + " years old");

// console.log("23" - "10" - 3);
// console.log("23" / "2");

// let n = "1" + 1;

// n = n - 1;

// console.log(n);

// /* ── Truthy and Falsy Values ── */

// // Falsy values: 0, '', undefined, null, NaN

// console.log(Boolean(0));
// console.log(Boolean(undefined));
// console.log(Boolean("Vrund"));
// console.log(Boolean({}));
// console.log(Boolean(""));

// const money = 100;

// if (money) {
//   console.log("Don't spend it all ;)");
// } else {
//   console.log("You should get a job!");
// }

// let height = 0;

// if (height) {
//   console.log("YAY! Height is defined");
// } else {
//   console.log("Height is UNDEFINED");
// }

// /* ── Equality Operators: == vs. === ── */

// {
//   const age = "18";

//   if (age === 18) {
//     console.log("You just became an adult :D (strict)");
//   }

//   if (age == 18) {
//     console.log("You just became an adult :D (loose)");
//   }
// }

// const favourite = Number(prompt("What's your favourite number?"));

// console.log(favourite);
// console.log(typeof favourite);

// if (favourite === 23) {
//   console.log("Cool! 23 is an amazing number!");
// } else if (favourite === 7) {
//   console.log("7 is also a cool number");
// } else if (favourite === 9) {
//   console.log("9 is also a cool number");
// } else {
//   console.log("Number is not 23 or 7 or 9");
// }

// if (favourite !== 23) {
//   console.log("Why not 23?");
// }

// /* ── Logical Operators ── */

// const hasDriversLicense = true;
// const hasGoodVision = true;

// console.log(hasDriversLicense && hasGoodVision);
// console.log(hasDriversLicense || hasGoodVision);
// console.log(!hasDriversLicense);

// // const isTired = false;

// const isTired = false;

// console.log(hasDriversLicense && hasGoodVision && isTired);

// if (hasDriversLicense && hasGoodVision && !isTired) {
//   console.log("Bansi is able to drive!");
// } else {
//   console.log("Someone else should drive...");
// }

/* ── Coding Challenge #3 ── */

/*
Two gymnastics teams: Vrund and Prince.

1. Calculate average scores.
2. Compare both averages.
3. Handle a draw.
4. Minimum winning score: 100.
5. A draw also requires both scores to be at least 100.

TEST DATA:
Vrund: 96, 108, 89
Prince: 88, 91, 110

BONUS 1:
Vrund: 97, 112, 101
Prince: 109, 95, 123

BONUS 2:
Vrund: 97, 112, 101
Prince: 109, 95, 106
*/

/*
// Original test data

const scoreVrund = (96 + 108 + 89) / 3;
const scorePrince = (88 + 91 + 110) / 3;

console.log(scoreVrund, scorePrince);

if (scoreVrund > scorePrince) {
  console.log('Vrund wins the trophy 🏆');
} else if (scorePrince > scoreVrund) {
  console.log('Prince wins the trophy 🏆');
} else if (scoreVrund === scorePrince) {
  console.log('Both win the trophy!');
}


// Bonus 1 and 2

const scoreVrund = (97 + 112 + 80) / 3;
const scorePrince = (109 + 95 + 50) / 3;

console.log(scoreVrund, scorePrince);

if (scoreVrund > scorePrince && scoreVrund >= 100) {
  console.log('Vrund wins the trophy 🏆');
} else if (scorePrince > scoreVrund && scorePrince >= 100) {
  console.log('Prince wins the trophy 🏆');
} else if (
  scoreVrund === scorePrince &&
  scoreVrund >= 100 &&
  scorePrince >= 100
) {
  console.log('Both win the trophy!');
} else {
  console.log('No one wins the trophy 😭');
}
*/

/* ── The switch Statement ── */

// const day = "friday";

// switch (day) {
//   case "monday":
//     console.log("Plan course structure");
//     console.log("Go to coding meetup");
//     break;

//   case "tuesday":
//     console.log("Prepare theory videos");
//     break;

//   case "wednesday":
//   case "thursday":
//     console.log("Write code examples");
//     break;

//   case "friday":
//     console.log("Record videos");
//     break;

//   case "saturday":
//   case "sunday":
//     console.log("Enjoy the weekend :D");
//     break;

//   default:
//     console.log("Not a valid day!");
// }

// // Same logic using if / else

// if (day === "monday") {
//   console.log("Plan course structure");
//   console.log("Go to coding meetup");
// } else if (day === "tuesday") {
//   console.log("Prepare theory videos");
// } else if (day === "wednesday" || day === "thursday") {
//   console.log("Write code examples");
// } else if (day === "friday") {
//   console.log("Record videos");
// } else if (day === "saturday" || day === "sunday") {
//   console.log("Enjoy the weekend :D");
// } else {
//   console.log("Not a valid day!");
// }

/* ── Statements and Expressions ── */

// Expressions

// 3 + 4;
// 1991;
// true && false && !false;

// if (23 > 10) {
//   const str = "23 is bigger";
// }

// const me = "Vrund";

// console.log(`I'm ${2037 - 2005} years old ${me}`);

/* ── The Conditional (Ternary) Operator ── */

// {
//   const age = 23;

//   // age >= 18
//   //   ? console.log('I like to drink wine 🍷')
//   //   : console.log('I like to drink water 💧');

//   const drink = age >= 18 ? "wine 🍷" : "water 💧";

//   console.log(drink);

//   let drink2;

//   if (age >= 18) {
//     drink2 = "wine 🍷";
//   } else {
//     drink2 = "water 💧";
//   }

//   console.log(drink2);

//   console.log(`I like to drink ${age >= 18 ? "wine 🍷" : "water 💧"}`);
// }

/* ── Coding Challenge #4 ── */

/*
Create a simple tip calculator.

Rules:
- Tip 15% when bill is between 50 and 300.
- Otherwise, tip 20%.

1. Calculate the tip using a ternary operator.
2. Print the bill, tip and total.

TEST DATA: 275, 40, 430
*/

/*
const bill = 430;

const tip = bill <= 300 && bill >= 50
  ? bill * 0.15
  : bill * 0.2;

console.log(
  `The bill was ${bill}, the tip was ${tip}, and the total value ${bill + tip}`
);
*/
