const fullName = "hello world"; // => {'h': 1, 'e': 1, 'l':}
const fullNameArr = fullName.split("");
const initialValue = {};

const charCount = fullNameArr.reduce((acc, curr) => {
  if (curr !== " ") {
    if (acc[curr] === undefined) {
      acc[curr] = 1;
    } else {
      acc[curr] += 1;
    }
  }

  return acc;
}, initialValue);
3;
console.log(charCount);
