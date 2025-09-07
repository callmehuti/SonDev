function generateRandomArray(n, min, max) {
  const arr = [];

  for (let i = 0; i < n; i++) {
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    arr[i] = randomNumber;
  }

  console.log(`before changing: ${arr}`);

  return arr;
}

const userInput = +prompt(`Enter a number`);
const arr = generateRandomArray(userInput, -100, 100)
console.log(arr);


// 11. Thêm một số nguyên vào đầu mảng
const anotherInput = +prompt(`Enter a number`);

for (let i = 0; i <= arr.length; i++) {
  arr[i] = arr[i + 1]
}
arr[0] = anotherInput;

console.log(`after adding: ${arr}`);