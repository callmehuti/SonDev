// let userInput = prompt("Enter a number");
// console.log(typeof Number(userInput), userInput);
// let countNum = 0;

// while (!userInput || typeof Number(userInput) !== "number") {
//   userInput = prompt("Enter a number");
// }

// for (let num = 0; num < userInput.length; num++) {
//   countNum++;
// }

// console.log(`There is ${countNum} characters in ${userInput}`);

/*
1. tạo một mảng n phần tử từ 0 => 100
2. Tính tổng các số nguyên dương trong mảng
3. Xác định tổng của các số ở vị trí chẵn và vị trí lẻ
4. Đếm xem có bao nhiêu số chia hết cho 4 và tận cùng là số 6
5. Thay các phần tử lẻ bằng 2 lần giá trị của nó

6. 
*/

// 1. tạo một mảng n phần tử từ 0 => 100

const userInput = +prompt("Enter a number n: ");
const arr = [];

for (let index = 0; index < userInput; index++) {
  const randomNum = Math.floor(Math.random() * 75);
  arr[index] = randomNum;
}

console.log(`Origin array: ${arr}`);

// 2+3

let evenSum = 0;
let oddSum = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    evenSum += arr[i];
  } else {
    oddSum += arr[i];
  }
}
// console.log(`Sum of EVEN num in the array is: ${evenSum}`);
// console.log(`Sum of ODD num in the array is: ${oddSum}`);

// 4: is divisible by 4 and end with 6

let count = 0;
for (let i = 0; i < arr.length; i++) {
  if(arr[i] % 4 === 0 && arr[i] % 10 === 6) {
    count++
  }
}
// console.log(`There are ${count} of numbers that are divisible by 4 and end with 6.`);

// 5

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 !== 0) {
    arr[i] *= 2;
  }
}

// console.log(`The array after doubling the odd numbers: ${arr}`);

// Tạo một mảng n phần tử từ có giá trị ngẫu nhiên từ -100 => 100

// Math.floor(max - min + 1) + min 