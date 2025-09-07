// Bình thường
// 1. Tìm giá trị lớn nhất và nhỏ nhất trong mảng
// Input: [1, 2, 3, 2, 7, 5, 6, 10, 8, 0];
// Output: [0. 10];

// ANSWER

const findMinMax = (arr) => {
  const maxNum = Math.max(...arr);
  const minNum = Math.min(...arr);
  console.log(`[${minNum}. ${maxNum}]`);
};

// const arr = [1, 2, 3, 2, 7, 5, 6, 10, 8, 0];
// findMinMax(arr);

// -----------------------------------

// 2. Dựa trên một mảng số cho trước, tạo một mảng mới chỉ chứa các số chẵn.
// Input: [1, 2, 3, 4, 7, 5, 6, 10, 8];
// Output: [2, 4, 6, 10, 8];

// ANSWER

// Creates a new array  populated with the results of calling a provided function on every element in the calling array.

// const findEvenArr = (arr) => {
//   const resultArr = arr
//     .map((value) => {
//       if (value % 2 === 0) {
//         return value;
//       }
//     })
//     .filter((value) => value !== undefined);
//   console.log(resultArr);
// };

// Creates a shallow copy of a portion of a given array that satisfies the provided function (condition)

const findEvenArr = (arr) => {
  const resultArr = arr.filter((value) => value % 2 === 0);
  console.log(resultArr);
};

// const arr = [1, 2, 3, 4, 7, 5, 6, 10, 8];
// findEvenArr(arr);

// -----------------------------------

// 3. Đảo ngược thứ tự các phần tử trong một mảng mà không sử dụng phương thức đảo ngược reverse().
// Input: [1, 2, 3];
// Output: [3, 2, 1];

// ANSWER

// const reverseArr = (arr) => {
//   const resultArr = [];
//   for (let index = arr.length - 1; index >= 0; index--) {
//     resultArr.push(arr[index]);
//   }
//   console.log(resultArr);
// };

const reverseArr = (arr) => {
  const resultArr = [];
  arr.forEach((value) => {
    resultArr.unshift(value);
  });
  console.log(resultArr);
};

// const arr = [1, 2, 3];
// reverseArr(arr);

// -----------------------------------

// 4. Nối 2 mảng.
// Input: [1, 2, 3], [4, 5, 6];
// Output: [1, 2, 3, 4, 5, 6];

// ANSWER

// May use "concat" or "push"

const connectArr = (arr1, arr2) => {
  const resultArr = [...arr1, ...arr2];
  console.log(resultArr);
};

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// connectArr(arr1, arr2);

// -----------------------------------

// 5. Viết một hàm tính và trả về tổng của tất cả các phần tử trong một mảng số.
// Input: [1, 2, 3, 4, 5];
// Output: 15;

// ANSWER

const sumArr = (arr) => {
  let initialValue = 0;
  const result = arr.reduce((previousValue, currentValue) => {
    return previousValue + currentValue;
  }, initialValue);
  console.log(result);
};

// const arr = [1, 2, 3, 4, 5];
// sumArr(arr);

// -----------------------------------

// 6. Viết một hàm tính và trả về tổng các số lẻ các phần tử trong một mảng số.
// Input: [1, 3, 6, 7, 8, 10, 11];
// Output: 22;

// ANSWER

const sumEvenArr = (arr) => {
  let initialValue = 0;
  const result = arr.reduce((total, currentValue) => {
    if (currentValue % 2 !== 0) {
      total += currentValue;
    }
    return total;
  }, initialValue);
  console.log(result);
};

// const arr = [1, 3, 6, 7, 8, 10, 11];
// sumEvenArr(arr);

// -----------------------------------

// 7. Kiểm tra xem mảng có phải là một mảng tăng dần hay không
// Input: [1, 2, 4, 5, 7, 8];
// Output: true;

// ANSWER

const isAscending = (arr) => {
  let checkingFlag = true;
  for (let index = 0; index < arr.length; index++) {
    if (arr[index] > arr[index + 1]) {
      checkingFlag = false;
      break;
    }
  }
  console.log(checkingFlag);
};

// const arr = [3, 2, 5, 5, 7, 8];
// isAscending(arr);

// -----------------------------------

// 8. Từ một mảng đối tượng có thuộc tính tên và tuổi, sắp xếp mảng dựa trên tuổi.
// Input: [{name: 'Alice', age: 30}, {name: 'Bob', age: 25}, {name: 'Charlie', age: 35}]
// Output: Sorted by age: [{name: 'Bob', age: 25}, {name: 'Alice', age: 30}, {name: 'Charlie', age: 35}]

// ANSWER

const filterAge = (arr) => {
  arr.sort((person1, person2) => person1.age - person2.age);
  console.log(arr);
};

// const arr = [
//   { name: "Alice", age: 30 },
//   { name: "Bob", age: 25 },
//   { name: "Charlie", age: 35 },
// ];
// filterAge(arr);

// -----------------------------------

// 9. Viết các hàm để thực hiện tính tổng trong phạm vi cho trước.
// Input: An array [1, 3, 5, 7, 9] and a range query for sum from index 1 to 3.
// Output: Sum of elements from index 1 to 3: 15

// ANSWER

const sumGivenRange = (arr, startIndex, endIndex) => {
  let initialValue = 0;
  const result = arr
    .slice(startIndex, endIndex + 1)
    .reduce((sumRange, currentValue) => {
      return sumRange + currentValue;
    }, initialValue);
  console.log(result);
};

// const arr = [1, 3, 5, 7, 9];
// const startIndex = 1;
// const endIndex = 3;
// sumGivenRange(arr, startIndex, endIndex);

// -----------------------------------

// 10. Tìm số lần xuất hiện của một giá trị cụ thể trong mảng:
// Input: [2, 5, 2, 8, 2, 9, 2], findData = 2.
// Output: 4

// ANSWER

const numOccurrences = (arr, findData) => {
  const result = arr.filter((value) => value === findData).length;
  console.log(result);
};

// const arr = [2, 5, 2, 8, 2, 9, 2];
// const findData = 2;
// numOccurrences(arr, findData);

// -----------------------------------

// Hơi khó

// 11. Viết một hàm nhận vào hai mảng và trả về một mảng chứa phần giao của hai mảng
// Input: [1, 2, 3, 4] and [3, 4, 5, 6]
// Output: [3, 4]

// ANSWER

const intersectArr = (arr1, arr2) => {
  const result = arr1.filter((value) => arr2.indexOf(value) !== -1);
  console.log(result);
};

// const arr1 = [1, 2, 3, 4];
// const arr2 = [3, 4, 5, 6];
// intersectArr(arr1, arr2);

// -----------------------------------

// 12. Viết một hàm để dịch chuyển các phần tử của một mảng sang phải đi tự một vị trí cụ thể
// Input: [1, 2, 3, 4, 5], position index 3
// Output: [4, 5, 1, 2, 3];

// ANSWER

const shiftAPosition = (arr, position) => {
  const result = arr.slice(position).concat(arr.slice(0, position));
  console.log(result);
};

// const arr = [1, 2, 3, 4, 5];
// const position = 3;
// shiftAPosition(arr, position);

// -----------------------------------

// 13. Viết một hàm để loại bỏ các giá trị trùng lặp từ một mảng, chỉ giữ lại các giá trị duy nhất.
// Input: [1, 2, 3, 2, 7, 5, 6, 5, 8];
// Output: [1, 2, 3, 7, 5, 6, 8];

// ANSWER

// const removeDuplicateArr = (arr) => {
//   const result = arr.filter((value, index) => arr.indexOf(value) === index);
//   console.log(result);
// }

// const removeDuplicateArr = (arr) => {
//   const uniqueObj = new Set(arr);
//   const result = [...uniqueObj];
//   console.log(result);
// };

const removeDuplicateArr = (arr) => {
  const result = {};
  for (const value of arr) {
    if (result[value] === undefined) {
      result[value] = 1;
      continue;
    }
    result[value]++;
  }
  console.log(Object.keys(result));
};

// const arr = [1, 2, 3, 2, 7, 5, 6, 5, 8];
// removeDuplicateArr(arr);

// -----------------------------------

// 14. Viết một hàm trả về một mảng chưa các phần tử trùng lặp.
// Input: [1, 2, 3, 2, 4, 5, 6, 5, 7];
// Output: [2, 5];

// ANSWER

const keepDuplicate = (arr) => {
  const result = arr.filter((value, index) => arr.indexOf(value) !== index);
  console.log(result);
};

// const arr = [1, 2, 3, 2, 4, 5, 6, 5, 7];
// keepDuplicate(arr);

// -----------------------------------

// 15. Viết một hàm để tìm dãy con tăng dài nhất trong một mảng.
// Input: [10, 22, 9, 33, 21, 50, 41, 60, 80]
// Output: [10, 22, 33, 50, 60, 80]

// ANSWER

const longestArr = (arr) => {
  const longestAscendingArr = [];

  for (const value of arr) {
    if (longestAscendingArr.length === 0) {
      longestAscendingArr.push(value);
      continue;
    }
    const finalIndexValue = longestAscendingArr[longestAscendingArr.length - 1];
    if (finalIndexValue < value) {
      longestAscendingArr.push(value);
      continue;
    }
  }

  console.log(longestAscendingArr);
};

// const arr = [10, 22, 9, 33, 21, 50, 41, 60, 80];
// longestArr(arr);

//-------------------------------------

// 16: Tìm số lần xuất hiện của mỗi phần tử và sắp xếp chúng theo thứ tự giảm dần
// Input: [1, 2, 2, 3, 3, 3, 4]
// Output: [{ element: 3, count: 3 }, { element: 2, count: 2 }, { element: 4, count: 1 }, { element: 1, count: 1 }]

const countOccurrencesObj = (arr) => {
  const countingObj = {};
  for (const value of arr) {
    if (countingObj[value] === undefined) {
      countingObj[value] = { element: value, count: 1 };
      continue;
    }
    countingObj[value].count++;
  }
  const result = Object.values(countingObj).sort(
    (obj1, obj2) => obj2.count - obj1.count
  );
  console.log(countingObj);
  // console.log(result);
};

const arr = [1, 2, 2, 3, 3, 3, 4];
countOccurrencesObj(arr);

//-------------------------------------

// 17. Chuyển đổi mảng số thành mảng chữ số tiếng Anh:
// Input: [3, 1, 0, 9]
// Output: ["three", "one", "zero", "nine"]

// ANSWER

function numberToWord(arr) {
  const words = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
  ];

  const result = [];
  for (const value of arr) {
    result.push(words[value]);
  }
  console.log(result);
}

// const arr = [3, 1, 0, 9];
// numberToWord(arr);

//-------------------------------------

// Khó vcl
// 18. Nhận một mảng gồm giá với prices[i] là giá của cổ phiếu.
// Bạn muốn tối đa hóa lợi nhuận của mình bằng cách chọn một ngày để mua một cổ phiếu và chọn một ngày khác trong tương lai để bán cổ phiếu đó.
// Trả về lợi nhuận tối đa bạn có thể đạt được từ giao dịch này. Nếu bạn không thể đạt được bất kỳ lợi nhuận nào, hãy trả về 0.
// Gợi ý.
// Sử dụng một biến lưu giá thấp nhất và một biến lưu lợi nhuận = 0.
// Khi giá của ngày đó còn thấp hơn giá thấp nhất thì cập nhật lại giá thấp nhất
// Lấy giá ngày đó trừ đi giá thấp nhất nếu lợi nhuận còn cao hơn lợi nhuận thì cập nhật lại lợi nhuật

// Input: prices = [7,1,5,3,6,4]
// Output: 5
// Explanation: Mua ở ngày 2 (price = 1) và bán ở ngày 5 (price = 6), lợi nhuận = 6-1 = 5.
// Mua ở ngày 2 và bán ở ngày 1 là không được phép vì bạn phải mua trước khi bạn bán.

// Input: prices = [7,6,4,3,1]
// Output: 0
// Explanation: Trường hợp này không có giao dịch nào nên lợi nhuận lớn nhát = 0.

//20. Cho một mảng số nums, Tìm một mảng phụ với tổng lớn nhất và trả về tổng đó.
// Gợi ý: Tạo một biến tổng = 0; một biến max, khi biến tổng còn lớn hơn max thì cập nhật lại max, khi tổng < 0 thì cập nhật lại sum = 0;
// Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
// Output: 6
// Explanation: mảng phụ [4,-1,2,1] có tổng lớn nhất là 6.

// Input: nums = [1]
// Output: 1
// Explanation: mảng phụ [1] có tổng lớn nhất 1.

// Input: nums = [5,4,-1,7,8]
// Output: 23
// Explanation: mảng phụ [5,4,-1,7,8] có tổng lớn nhất 23.

// Input: nums = [-2, 1]
// Output: 1
// Explanation: mảng phụ [1] có tổng lớn nhất 1.

// Input: nums = [1, 2]
// Output: 3
// Explanation: mảng phụ [1, 2] có tổng lớn nhất 3.

// Input: nums = [-2,-3,-1]
// Output: -1
// Explanation: mảng phụ [-1] có tổng lớn nhất -1.
