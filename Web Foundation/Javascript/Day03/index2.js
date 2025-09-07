const userInput = +prompt("Enter a number n: ");
const arr = [];
let positiveSum = 0;
let negativeSum = 0;

// 7. Xác định xem tổng các số dương lớn hơn hay nhỏ hơn tổng các số âm

for (let index = 0; index < userInput; index++) {
  const randomNum = Math.floor(Math.random() * 101) - 50;
  arr[index] = randomNum;

  if (randomNum > 0) {
    positiveSum += randomNum;
  } else {
    negativeSum += randomNum;
  }
}

console.log(arr);
console.log("Sum of positive numbers:", positiveSum);
console.log("Sum of negative numbers:", negativeSum);

if (positiveSum === negativeSum * -1) {
  console.log(
    "Sum of positive numbers is equal to the sum of negative numbers."
  );
} else if (positiveSum > negativeSum * -1) {
  console.log(
    "Sum of positive numbers is greater than the sum of negative numbers."
  );
} else {
  console.log(
    "Sum of positive numbers is smaller than the sum of negative numbers."
  );
}

// 8. Thay tất cả các số nguyên âm bằng số nguyên dương tương ứng

for (let index = 0; index < arr.length; index++) {
  if (arr[index] < 0) {
    arr[index] *= -1;
  }
}
console.log(`The array after changing: ${arr}`);

// 9. Nhập vào môt số x, tìm xem mảng có bao nhiêu số bằng x, lớn hơn x và nhỏ hơn x
const additionalInput = +prompt(`Enter a number X`);
let greaterThanX = 0;
let smallerThanX = 0;
let equalToX = 0;

for (let index = 0; index < arr.length; index++) {
  if (arr[index] === additionalInput) {
    equalToX++;
  } else if (arr[index] > additionalInput) {
    greaterThanX++;
  } else {
    smallerThanX++;
  }
}

console.log(`
${equalToX} EQUAL ,
${greaterThanX} GREATER ,
${smallerThanX} SMALLER 
`);

// 10. Nhập số nguyên x và y, tìm xem có bao nhiêu số nằm trong khoảng x và y
const intX = +prompt(`Enter an integer X`);
const intY = +prompt(`Enter an integer Y`);
let countXY = 0;


for (let index = 0; index < arr.length; index++) {
  if (arr[index] >= intX && arr[index] <= intY) {
    console.log(arr[index]);
    countXY++;
  }
}

console.log(`There are ${countXY} numbers are in btw ${intX} and ${intY}`);

// 11. Thêm một số nguyên vào đầu mảng

