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
function greeting(person) {
    if (person === void 0) { person = "stranger"; }
    return "Hi there ".concat(person);
}
greeting();
