// var isPalindrome = function (x) {
//   let xStr = x.toString();
//   let xArr = xStr.split("");
//   let reversedX = [...xArr].reverse();
//   let reversedXStr = reversedX.join("");
//   if (xStr !== reversedXStr) return false;
//   return true;
// };

var isPalindrome = function (x) {
  console.log(x);
  let xStr = x.toString();
  let reversedXStr = "";
  for (let i = xStr.length - 1; i >= 0; i--) {
    reversedXStr += xStr[i];
  }
  if (xStr !== reversedXStr) return false;
  return true;
};

// let x = 121;
// let x = -121;
let x = 12;
console.log(isPalindrome(x));
