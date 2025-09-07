// Bình thường
// 1. Tìm giá trị lớn nhất và nhỏ nhất trong mảng
// Input: [1, 2, 3, 2, 7, 5, 6, 10, 8, 0];
// Output: [0. 10];

// const originArr = [1, 2, 3, 2, 7, 5, 6, 10, 8, 0];
// Case 1:
// const minVal = Math.min(...originArr);
// const maxVal = Math.max(...originArr);
// console.log(`[${minVal}. ${maxVal}]`);

// Case 2:
// let maxVal = originArr[0];
// const findMax = originArr.map((value, index) => {
//   if (value > maxVal) {
//     maxVal = value;
//   }
// });

// let minVal = originArr[0];
// const findMin = originArr.map((value, index) => {
//   if (value < minVal) {
//     minVal = value;
//   }
// });

// console.log(`[${minVal}. ${maxVal}]`);

// Case 3:
// const findMinMax = originArr.sort((a,b) => a - b);
// console.log(`[${findMinMax.slice(0, 1)}. ${findMinMax.slice(-1)}]`);

// Case 4:
// let maxVal = originArr[0];
// // findMax -> creates to a new array
// originArr.forEach( value => {
//   if (value > maxVal) {
//     maxVal = value;
//   }
// })

// -----------------------------------

// 2. Dựa trên một mảng số cho trước, tạo một mảng mới chỉ chứa các số chẵn.
// Input: [1, 2, 3, 4, 7, 5, 6, 10, 8];
// Output: [2, 4, 6, 10, 8];
// const originArr = [1, 2, 3, 4, 7, 5, 6, 10, 8];

// // Thay doi gia tri cua phan tu
// const evenArr = [];
// originArr.forEach((value) => {
//   if (value % 2 == 0) {
//     evenArr.push(value);
//   }
// });
// console.log(evenArr);
// -----------------------------------

// 3. Đảo ngược thứ tự các phần tử trong một mảng mà không sử dụng phương thức đảo ngược reverse().
// Input: [1, 2, 3];
//  1 2 3 2 4 2 1 3 1
// Output: [3, 2, 1];
// const originArr = [1, 2, 3];
// // const reversed = originArr.reverse();
// // console.log(reversed);

// const reversedArr = [];
// originArr.forEach( (value) => {
//   reversedArr.unshift(value);
// });
// console.log(reversedArr);
// -----------------------------------

// 4. Nối 2 mảng.
// ... Spread syntax
// Input: [1, 2, 3], [4, 5, 6];
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// const connectedArr = [...arr1, ...arr2];
// connectedArr.push(...arr1, ...arr2);
// console.log(connectedArr);


// push
// const connectedArr = [];
// arr1.forEach((value) => {
//   connectedArr.push(value)
// })
// arr2.forEach((value) => {
//   connectedArr.push(value)
// })
// console.log(connectedArr);

// concat
// const connectedArr = arr1.concat(arr2);

// Output: [1, 2, 3, 4, 5, 6];
// -----------------------------------

// 5. Viết một hàm tính và trả về tổng của tất cả các phần tử trong một mảng số.
// Input: [1, 2, 3, 4, 5];
// const originArr = [1, 2, 3, 4, 5];
// let sum = 0;
// function calSum(arr) {
//   originArr.forEach((value) => {
//     sum += value;
//   });
//   return sum;
// }

// console.log(calSum(originArr));
// Output: 15;
// -----------------------------------

// 6. Viết một hàm tính và trả về tổng các số lẻ các phần tử trong một mảng số.
// Input: [1, 3, 6, 7, 8, 10, 11];
// const originArr = [1, 3, 6, 7, 8, 10, 11];
// let sum = 0;
// function calOddNums(arr) {
//   originArr.forEach((value) => {
//     if(value % 2 != 0) {
//       sum += value;
//     }
//   })
//   return sum;
// }

// console.log(calOddNums(originArr));
// Output: 22;
// -----------------------------------

// 7. Kiểm tra xem mảng có phải là một mảng tăng dần hay không
// Input: [1, 2, 4, 5, 7, 8];
// const originArr = [3, 2, 4, 5, 7, 8];

// let ascendingSign = true;
// for (let index = 0; index < originArr.length; index++) {
//   if (originArr[index + 1] - originArr[index] < 0) {
//     ascendingSign = false;
//     break;
//   }
// }
// console.log(ascendingSign);

// Output: true;
// -----------------------------------

// 8. Từ một mảng đối tượng có thuộc tính tên và tuổi, sắp xếp mảng dựa trên tuổi.
// Input: [{name: 'Alice', age: 30}, {name: 'Bob', age: 25}, {name: 'Charlie', age: 35}]
// const listPpl = [{name: 'Alice', age: 30}, {name: 'Bob', age: 25}, {name: 'Charlie', age: 35}];
// listPpl.sort((ppl1, ppl2) => {
//   return ppl1.age - ppl2.age;
// })
// console.log(listPpl);

// Output: Sorted by age: [{name: 'Bob', age: 25}, {name: 'Alice', age: 30}, {name: 'Charlie', age: 35}]
// -----------------------------------

// 9. Viết các hàm để thực hiện tính tổng trong phạm vi cho trước.
// Input: An array [1, 3, 5, 7, 9] and a range query for sum from index 1 to 3.
// const originArr = [1, 3, 5, 7, 9];
// let start = 1;
// let end = 3;
// // let sum = 0;
// const sumRangeQuery = originArr.slice(start, end+1);
// // sumRangeQuery.forEach(value => {
// //   sum += value;
// // })

// const result = sumRangeQuery.reduce((sum, value) => {
//   return sum += value;
// }, 0)
// console.log(result);
// Output: Sum of elements from index 1 to 3: 15
// -----------------------------------

// 10. Tìm số lần xuất hiện của một giá trị cụ thể trong mảng:
// Input: [2, 5, 2, 8, 2, 9, 2], findData = 2.
// const originArr = [2, 5, 2, 8, 2, 9, 2, "2"];
// const findData = 2;
// let count = 0;
// originArr.forEach((value) => {
//   if (value === findData) {
//     count++;
//   }
// });
// console.log(count);

// Output: 4

// -----------------------------------
// Hơi khó

// 11. Viết một hàm nhận vào hai mảng và trả về một mảng chứa phần giao của hai mảng
// Input: [1, 2, 3, 4] and [3, 4, 5, 6]
// const arr1 = [1, 2, 3, 4];
// const arr2 = [3, 4, 5, 6];

// arr1.unshift(arr2)[(1, 2, 3, 4, 3, 4, 5, 6)];
// const newArr = [];

// arr1.forEach((value1) => {
//   arr2.forEach((value2) => {
//     if(value2 === value1) {
//       newArr.push(value1);
//     }
//   });
// });
// console.log(newArr);

// arr1.forEach((value1) => {
//   if (arr2.indexOf(value1) !== -1) {
//     newArr.push(value1);
//   }
// });

// Output: [3, 4]
// -----------------------------------

// 13. Viết một hàm để dịch chuyển các phần tử của một mảng sang phải đi tự một vị trí cụ thể
// Input: [1, 2, 3, 4, 5], position 3
// const originArr = [1, 2, 3, 4, 5];
// const position = 8;

// function shiftToRightP(arr, position) {
//   const arr1 = arr.slice(0, position);
//   const arr2 = arr.slice(position);

//   const shiftedArr = arr2.concat(arr1);
//   console.log(shiftedArr);
//   return shiftedArr;
// }

// shiftToRightP(originArr, position);

// Output: [4, 5, 1, 2, 3];
// -----------------------------------

// 14. Viết một hàm để loại bỏ các giá trị trùng lặp từ một mảng, chỉ giữ lại các giá trị duy nhất.
// Input: [1, 2, 3, 2, 7, 5, 6, 5, 8];
const originArr14 = [1, 2, 3, 2, 7, 5, 6, 5, 8, 8, 10];

const obj = {};

const emptyArr = [];
for (const value of originArr14) {
  // console.log(value);
  if(obj[value] === undefined) {
    obj[value] = 1;
    emptyArr.push(value);
    // console.log("push", emptyArr);
    continue;
  }
  obj[value] += 1;
  // console.log(obj);
}

console.log("----");
console.log(obj);
console.log("----");
console.log(Object.keys(obj));

// function rmvDuplicate(arr) {
//   // let newArr = [];

//   // for (let i = 0; i < arr.length; i++) {
//   //   if (newArr.indexOf(arr[i]) === -1) {
//   //     newArr.push(arr[i]);
//   //   }
//   // }

// Input: [1, 2, 3, 2, 7, 5, 6, 5, 8];
// 1: 0, 2: 1, 3: 2 .... 2: 3, 7: 4, 5: 5, 6: 6
// indexOf -> first index of arr that satisfy the condition

// 1: 0 
// indexOf(item) = 0 === 0

// filter [1, 2, 3, ]

// 2: 3
// indexOf(item) = 1 === 1

//   const filterDuplicate = originArr.filter((item, index) => {
//     return originArr.indexOf(item) === index;
//   });

//   return filterDuplicate;
// }

// console.log(rmvDuplicate(originArr));
// Output: [1, 2, 3, 7, 5, 6, 8];
// -----------------------------------

// 15. Viết một hàm trả về một mảng chứa các phần tử trùng lặp.
// Input: [1, 2, 3, 2, 4, 5, 6, 5, 7];
// const originArr = [1, 2, 3, 2, 4, 5, 6, 5, 7];

// function keepDuplicate(arr) {
//   const filterDuplicate = originArr.filter((item, index) => {
//     return originArr.indexOf(item) !== index;
//   });

//   return filterDuplicate;
// }

// console.log(keepDuplicate(originArr));
// Output: [2, 5];
// -----------------------------------

// 16. Viết một hàm để tìm dãy con tăng dài nhất trong một mảng.
// Input: [10, 22, 9, 33, 21, 50, 41, 60, 80]
const originArr = [10, 22, 9, 33, 21, 50, 41, 60, 80];

// function findAscendingArr(arr) {
//   let longestAscendingArr = [];
//   let checkingAscedingArr = [];
//   let currentAscendingArr = [arr[0]];

//   for (let i = 0; i < originArr.length; i++) {
//     if (originArr[i + 1] > originArr[i]) {
//       checkingAscedingArr.push(originArr[i + 1]);
//     }
//   }

//   longestAscendingArr = [...currentAscendingArr, ...checkingAscedingArr];

//   return longestAscendingArr;
// }


function findAscendingArr(arr) {
  let longestAscendingArr = [];

  originArr.forEach((item) => {
    if (longestAscendingArr.length === 0) {
      longestAscendingArr.push(item);
    } else {
      const finalItem = longestAscendingArr[longestAscendingArr.length - 1];
      if (finalItem < item) {
        longestAscendingArr.push(item);
      }
    }
  });

  // [10, 22, 9, 33, 21, 50, 41, 60, 80]

  // for (let item of originArr) {
  //   if (longestAscendingArr.length === 0) {
  //     longestAscendingArr.push(item);
  //     continue;
  //   }
  //   const finalItem = longestAscendingArr[longestAscendingArr.length - 1];
  //   if (item < finalItem) continue;
  //   longestAscendingArr.push(item);
  // }

  return longestAscendingArr;
}

console.log(findAscendingArr(originArr));


// Output: [10, 22, 33, 50, 60, 80]
//-------------------------------------

// 17: Tìm số lần xuất hiện của mỗi phần tử và sắp xếp chúng theo thứ tự giảm dần
// Input: [1, 2, 2, 3, 3, 3, 4]
// const arr17 = [1, 2, 2, 3, 3, 3, 4];

// Output: [{ element: 3, count: 3 }, { element: 2, count: 2 }, { element: 4, count: 1 }, { element: 1, count: 1 }]

// OBJECT
//-------------------------------------

// 18. Chuyển đổi mảng số thành mảng chữ số tiếng Anh:
// Input: [3, 1, 0, 9]

// const originArr = [3, 1, 0, 9];

// function convertNumArrToWords(numArr) {
//   const words = [
//     "zero",
//     "one",
//     "two",
//     "three",
//     "four",
//     "five",
//     "six",
//     "seven",
//     "eight",
//     "nine",
//   ];
//   return numArr.map((num) => {
//     if (num >= 0 && num <= 9) {
//       return words[num];
//     }
//   });
// }

// console.log(convertNumArrToWords(originArr));

// Output: ["three", "one", "zero", "nine"]
//-------------------------------------

// Khó vcl
// 19. Nhận một mảng gồm giá với prices[i] là giá của cổ phiếu.
// Bạn muốn tối đa hóa lợi nhuận của mình bằng cách chọn một ngày để mua một cổ phiếu và chọn một ngày khác trong tương lai để bán cổ phiếu đó.
// Trả về lợi nhuận tối đa bạn có thể đạt được từ giao dịch này. Nếu bạn không thể đạt được bất kỳ lợi nhuận nào, hãy trả về 0.
// Gợi ý.
// Sử dụng một biến lưu giá thấp nhất và một biến lưu lợi nhuận = 0.
// Khi giá của ngày đó còn thấp hơn giá thấp nhất thì cập nhật lại giá thấp nhất
// Lấy giá ngày đó trừ đi giá thấp nhất nếu lợi nhuận còn cao hơn lợi nhuận thì cập nhật lại lợi nhuật

// const prices = [7, 6, 4, 3, 1];

// function tradingPrices(arr) {
//   let maxProfit = 0;
//   let minValue = prices[0];

//   for (let item of prices) {
//     if (item < minValue) {
//       minValue = item;
//     }
//     let profit = item - minValue;
//     if (profit > maxProfit) {
//       maxProfit = profit;
//     }
//   }

//   return maxProfit;
// }

// console.log(tradingPrices(prices));

// Input: prices = [7,1,5,3,6,4]
// Output: 5
// Explanation: Mua ở ngày 2 (price = 1) và bán ở ngày 5 (price = 6), lợi nhuận = 6-1 = 5.
// Mua ở ngày 2 và bán ở ngày 1 là không được phép vì bạn phải mua trước khi bạn bán.

// Input: prices = [7,6,4,3,1]
// Output: 0
// Explanation: Trường hợp này không có giao dịch nào nên lợi nhuận lớn nhát = 0.

//20. Cho một mảng số nums, Tìm một mảng phụ với tổng lớn nhất và trả về tổng đó.
// Gợi ý: Tạo một biến tổng = 0; một biến max, khi biến tổng còn lớn hơn max thì cập nhật lại max, khi tổng < 0 thì cập nhật lại sum = 0;

// const nums = [-2, -3, -1];

// function findLargestSum(arr) {
//   let sum = 0;
//   let maxValue = Number.NEGATIVE_INFINITY;

//   for (let item of nums) {
//     sum += item;

//     console.log("Max is: ---- ", maxValue);

//     if (sum > maxValue) {
//       maxValue = sum;
//     }

//     if (sum < 0) {
//       sum = 0;
//     }
//     console.log("sum is: ", sum);
//   }

//   return maxValue;
// }

// console.log(findLargestSum(nums));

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
