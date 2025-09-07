// function calculateTax(income: number, taxYear = 2022): number {
//   if (taxYear < 2022) return income * 1.5;
//   // Function lacks ending return statement and return type does not include 'undefined'
//   // JS by default always returns 'undefined' from our functions
//   // 'undefined' is not a number
//   return income * 2.0;
// }

// calculateTax(10_000);

// // noUnusedLocals
// // noUnusedParameters
// // noImplicitReturns

// let employee: {
//   readonly id: number;
//   name: string;
//   retire: (date: Date) => void;
// } = {
//   id: 1,
//   name: "",
//   retire: (date: Date) => {
//     console.log(date);
//   },
// };

// we can make this property optional 

let a = 100; // number
let b = "Coffee"; // string
let c = [true, false, false]; // boolean[]
let d = { age: number }; // object any
let e = [3]; // array number
let f; // any ?
let g = []; // any[]
