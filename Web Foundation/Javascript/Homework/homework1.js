/* Bài tập:
1. Taọ một mảng n phần tử từ 0 => 100
2. Tính tổng các số nguyên chẵn trong mảng
3. Xác định tổng của các số ở vị trí lẻ
4. Đếm xem có bao nhiêu số chia hết cho 4 và tận cùng là số 6
5. Thay các phần tử lẻ bằng 2 lần giá trị của nó
6. Tạo một mảng n phần tử từ có giá trị ngẫu nhiên từ -100 => 100
7. Xác định xem tổng các số dương lớn hơn hay nhỏ hơn tổng các số âm
8. Thay tất cả các số nguyên âm bằng số nguyên dương tương ứng
9. Nhập vào môt số x, tìm xem mảng có bao nhiêu số bằng x, lớn hơn x và nhỏ hơn x
10. Nhập số nguyên x và y, tìm xem có bao nhiêu số nằm trong khoảng x và y
11. Thêm một số nguyên vào đầu mảng
12. Nhấp số nguyên x, xoá các phần tử trong mảng có giá trị bằng x
13. Nhập vào p và vị trí cần chèn số nguyên x vào mảng
*/

// Generating a random array with the given min-max value and number of elements.

const generateRandomArr = (inputNum, minNum, maxNum) => {
  const arr = [];
  for (let i = 0; i < inputNum; i++) {
    const randomNum = Math.floor(
      Math.random() * (maxNum - minNum + 1) + minNum
    );
    arr[i] = randomNum;
  }
  return arr;
};

// 1. Taọ một mảng n phần tử từ 0 => 100
let userInput = 10;
const arr = generateRandomArr(userInput, 0, 100);
console.log(arr);

// Tìm các phần tử là số chẵn trong mảng
const findEvenNum = (arr) => {
  const evenArr = [];
  let evenArrIndex = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenArr[evenArrIndex] = arr[i];
      evenArrIndex++;
    }
  }
  console.log("evenArr: ", evenArr);
  return evenArr;
};

// 2. Tính tổng các số nguyên chẵn trong mảng
const sumEven = (arr) => {
  let sumEvenNum = 0;
  const evenArr = findEvenNum(arr);
  for (let i = 0; i < evenArr.length; i++) {
    sumEvenNum += evenArr[i];
  }
  console.log(
    `---Question 2: Sum of all EVEN numbers in the array is ${sumEvenNum}`
  );
  return sumEvenNum;
};

sumEven(arr);

// Tìm các phần tử là số lẻ trong mảng
const findOddNum = (arr) => {
  const oddArr = [];
  let oddArrIndex = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      oddArr[oddArrIndex] = arr[i];
      oddArrIndex++;
    }
  }
  console.log("oddArr: ", oddArr);
  return oddArr;
};

// 3. Xác định tổng của các số ở vị trí lẻ
const sumOdd = (arr) => {
  let sumOddNum = 0;
  const oddArr = findOddNum(arr);
  for (let i = 0; i < oddArr.length; i++) {
    sumOddNum += oddArr[i];
  }
  console.log(
    `---Question 3: Sum of all ODD numbers in the array is ${sumOddNum}`
  );
  return sumOddNum;
};

sumOdd(arr);

// 4. Đếm xem có bao nhiêu số chia hết cho 4 và tận cùng là số 6
const countNumByReqs = (arr) => {
  let count = 0;
  let reqIndex = 0;
  let countArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 4 === 0 && arr[i] % 10 === 6) {
      countArr[reqIndex] = arr[i];
      count++;
      reqIndex++;
    }
  }
  console.log(
    `---Question 4: There are ${count} of numbers in the array [${countArr}] that are divisible by 4 and end with 6`
  );
  return count;
};

countNumByReqs(arr);

// 5. Thay các phần tử lẻ bằng 2 lần giá trị của nó
const doubleOddNumber = (arr) => {
  const doubleOddArr = findOddNum(arr);
  for (let i = 0; i < doubleOddArr.length; i++) {
    doubleOddArr[i] *= 2;
  }
  console.log(
    `---Question 5: Doubling odd numbers in the array [${doubleOddArr}]`
  );
  return doubleOddArr;
};

doubleOddNumber(arr);

// 6. Tạo một mảng n phần tử từ có giá trị ngẫu nhiên từ -100 => 100
userInput = 5;
const secondArr = generateRandomArr(userInput, -100, 100);
console.log("---Second Array--- (-100 to 100)");
console.log(secondArr);

// 7. Xác định xem tổng các số dương lớn hơn hay nhỏ hơn tổng các số âm
const compareSumEvenWithSumOdd = (arr) => {
  let positiveSum = 0;
  let negativeSum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) positiveSum += arr[i];
    else if (arr[i] < 0) negativeSum += arr[i];
  }

  if (positiveSum > negativeSum * -1) {
    return `---Question 7: The sum of positive numbers ${positiveSum} is greater than the sum of negative numbers ${negativeSum}.`;
  } else if (positiveSum < negativeSum * -1) {
    return `---Question 7: The sum of positive numbers ${positiveSum} is less than the sum of negative numbers ${negativeSum}.`;
  } else {
    return `---Question 7: The sum of positive numbers ${positiveSum} is equal to the sum of negative numbers ${negativeSum}.`;
  }
};

const compareResult = compareSumEvenWithSumOdd(secondArr);
console.log(compareResult);

// 8. Thay tất cả các số nguyên âm bằng số nguyên dương tương ứng
const replaceNegativeNumWithPositive = (arr) => {
  const replaceNegWithPos = -1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) arr[i] *= replaceNegWithPos;
  }
  return arr;
};

const modifiedNegativeArr = replaceNegativeNumWithPositive(secondArr);
console.log("---Question 8: Replace all negative nums by positive nums");
console.log(modifiedNegativeArr);

// 9. Nhập vào môt số x, tìm xem mảng có bao nhiêu số bằng x, lớn hơn x và nhỏ hơn x
const countReqNums = (arr, numX) => {
  let greaterThanX = 0;
  let smallerThanX = 0;
  let equalToX = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === numX) equalToX++;
    else if (arr[i] > numX) greaterThanX++;
    else smallerThanX++;
  }

  console.log("---Question 9:");
  console.log(`There are: ${equalToX} numbers equal to X = ${numX}`);
  console.log(`There are: ${greaterThanX} numbers greater than X = ${numX}`);
  console.log(`There are: ${smallerThanX} numbers smaller than X = ${numX}`);
  return [equalToX, greaterThanX, smallerThanX];
};

const numX = 10;
const findReqNumsResult = countReqNums(secondArr, numX);

// 10. Nhập số nguyên x và y, tìm xem có bao nhiêu số nằm trong khoảng x và y
const countNumsInRangeXY = (arr, x, y) => {
  let countInXY = 0;
  const countArr = [];
  // ternary operator to check (x, y) with unknown relationship
  let min = x > y ? y : x;
  let max = x > y ? x : y;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= min && arr[i] <= max) {
      countArr[i] = arr[i];
      countInXY++;
    }
  }
  console.log(
    `---Question 10: There are ${countInXY} numbers in the array [${countArr}] that are in btw ${min} and ${max}`
  );
  return countInXY;
};

// const intX = +prompt(`Enter an integer X`);
// const intY = +prompt(`Enter an integer Y`);
const intX = 10;
const intY = 20;
countNumsInRangeXY(secondArr, intX, intY);

// 11. Thêm một số nguyên vào đầu mảng
const addToTop = (arr, addNum) => {
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = addNum;
  console.log(
    `---Question 11: Add a number ${addNum} to the top of the array [${arr}]`
  );
  return arr;
};
const addNum = 105;
addToTop(secondArr, addNum);

// 12. Nhập số nguyên x, xoá các phần tử trong mảng có giá trị bằng x
const removeEleByX = (arr, numX) => {
  console.log("Before removing an element");
  console.log(arr);
  const tempArr = [];
  let tempIndex = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] !== numX) {
      tempArr[tempIndex] = arr[i];
      tempIndex++;
    }
  }
  arr = tempArr;
  console.log(`After removing an element equal to numX = ${numX}`);
  console.log(tempArr);
  return arr;
};
console.log("---Question 12: ");
const question12arr = [1, 2, 3, 4, 1, 5, 1];
const removedNum = 1;
// const removedNum = +prompt("Enter a number");
removeEleByX(question12arr, removedNum);

// 13. Nhập vào p và vị trí cần chèn số nguyên x vào mảng
const insertEleAtIndex = (arr, index, numX) => {
  console.log(`Before inserting an numX = ${numX} at index ${index}`);
  console.log(arr);

  if (index >= 0 && index <= arr.length) {
    for (let i = arr.length; i > index; i--) {
      // i = 3, i > 2, i = 3--
      arr[i] = arr[i - 1];
      // [1, 2, 3, 3, 4, 1, 5, 1]
    }
    arr[index] = numX;
  } else console.log("Invalid index input");

  console.log("After inserting");
  console.log(arr);
  return arr;
};

console.log("---Question 13: ");
const question13arr = [1, 2, 3, 4, 1, 5, 1];
const insertIndex = 2;
const insertNumber = 99;
insertEleAtIndex(question13arr, insertIndex, insertNumber);
