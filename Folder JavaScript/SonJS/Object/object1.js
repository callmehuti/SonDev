// Dễ

// -------------------------------------

// 1. Copy Obj
// Input { name: "John",  address: { street: "123 Main St", city: "New York" } };
// Output { name: "John",  address: { street: "123 Main St", city: "New York" } };

// ANSWER

// const obj = {
//   name: "John",
//   address: { street: "123 Main St", city: "New York" },
// };

// // const copiedObj = {...obj}; // different address

// const copiedObj = {};
// for (const key in obj) {
//   copiedObj[key] = obj[key];
// }

// -------------------------------------

// 2. Return an array containing the keys of an object.
// Input: { make: "Toyota", model: "Camry", year: 2022 };
// Output: ["make", "model", "year"]

// ANSWER

// const obj = { make: "Toyota", model: "Camry", year: 2022 };

// // const arr = [];
// // for (const key in obj) {
// //   arr.push(key);
// // }

// const arrKeys = Object.keys(obj);

// console.log(arrKeys);

// -------------------------------------

// Bình thường

// -------------------------------------

// 3. Create a function that takes an object and returns a new object with the keys and values swapped.
// Input: { a: 1, b: 2, c: 3 }
// Output: { 1: "a", 2: "b", 3: "c" }

// ANSWER

// const obj = { a: 1, b: 2, c: 3 };

// const newObj = {};

// for (const key in obj) {
//   newObj[obj[key]] = key;
// }

// console.log(newObj);

// -------------------------------------

//Khó

// -------------------------------------

// 4. Create a function that compares two objects to check if they have the same key-value pairs.
// Input: { a: 1, b: 2 }, { b: 2, a: 1 }
// Output: true
// Input { a: 1, b: 2 }, { c: 3, a: 1, b: 2 }
// Output: false
// Input { a: 1, b: 2, c: 3 }, { a: 1, b: 2, c: 4 }
// Output: false

// ANSWER

const obj = { a: 1, b: 2, c: 3 };
const obj2 = { a: 1, b: 3, c: 3 };

let checkingFlag = true;

// const objKeys = Object.keys(obj);
// // a, b, c
// const objValues = Object.values(obj);
// //------ comparedObject
// const obj2Keys = Object.keys(obj2);
// // a, b, c
// const obj2Values = Object.values(obj2);

// function comparingObj() {
//   let checkingFlag = true;
//   if (objKeys.length !== obj2Keys.length) {
//     return false;
//   }
//   for (let index = 0; index <= objKeys.length; index++) {
//     if (objKeys[index] !== obj2Keys[index]) {
//       checkingFlag = false;
//       break;
//     }
//   }
//   for (let value = 0; value <= objValues.length; value++) {
//     if (objValues[value] !== obj2Values[value]) {
//       checkingFlag = false;
//       break;
//     }
//   }
//   return checkingFlag;
// }

// console.log("comparingObj() ", comparingObj());

// for (const key2 in obj2) {
//   if (objKeys.indexOf(key2) === -1 || objValues.indexOf(obj2[key2]) === -1) {
//     checkingFlag = false;
//   }
// }

// Son

// console.log(obj);
// console.log(obj2);

// for (const key2 in obj2) {
//   if (obj2[key2] !== obj[key2]) {
//     checkingFlag = false;
//   }
// }
// console.log(checkingFlag);

// function comparingObj() {
//   if (objKeys.length !== obj2Keys.length) {
//     checkingFlag = false;
//   }
//   for (const key of objKeys) {
//     if (obj2Keys.indexOf(key) === -1) {
//       checkingFlag = false;
//     }
//   }

//   if (checkingFlag === false) return checkingFlag;
// }

// -------------------------------------

// 5. Create a function that merges two objects into a single object.
// Input: { a: 1, b: 2 }, { b: 3, c: 4 }
// Output: { a: 1, b: 3, c: 4 }

// ANSWER

// const obj1 = { a: 1, b: 2 };
// const obj2 = { b: 3, c: 4 };

// const mergedObj = { ...obj1, ...obj2 };

// const mergedObj = {};

// Object.keys(obj1).forEach((key) => {
//   mergedObj[key] = obj1[key];
// });

// Object.keys(obj2).forEach((key2) => {
//   mergedObj[key2] = obj2[key2];
// })

// or using assign
// const mergedObj = Object.assign({}, obj1, obj2);

// console.log(mergedObj);

// -------------------------------------

// 6. Create a function that merges the objects into a single object.
// Input: [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "Charlie" }
// ];
// Output: {
//   1: { id: 1, name: "Alice" },
//   2: { id: 2, name: "Bob" },
//   3: { id: 3, name: "Charlie" }
// }

// ANSWER

// const arr = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "Charlie" },
// ];

// let mergedObj = {};

// // for (const eachObj of arr) {
// //   const idKey = Object.keys(eachObj);
// //   // [1, 2, 3]
// //   idKey.forEach((value) => {
// //     if (value === idKey[0]) {
// //       mergedObj[eachObj[value]] = eachObj;
// //     }
// //     return mergedObj;
// //   });
// // }

// for (const eachObj of arr) {
//   const idKey = eachObj.id;
//   mergedObj[idKey] = eachObj;
// }

// console.log(mergedObj);

// -------------------------------------

// 7. Create a function that groups an array of objects by a specific key into a new object.
//Input
// const students = [
//   { name: "Alice", grade: "A" },
//   { name: "Bob", grade: "B" },
//   { name: "Charlie", grade: "A" }
// ];
// const groupBy = "grade";
// Output: {
//   A: [
//     { name: "Alice", grade: "A" },
//     { name: "Charlie", grade: "A" }
//   ],
//   B: [
//     { name: "Bob", grade: "B" }
//   ]
// }

// ANSWER

// const students = [
//   { name: "Alice", grade: "A" },
//   { name: "Bob", grade: "B" },
//   { name: "Charlie", grade: "A" },
// ];

// const groupBy = "grade";

// const newObj = {};

// for (const obj of students) {
//   const gradeValue = obj[groupBy];

//   if (newObj[gradeValue] === undefined) {
//     newObj[gradeValue] = [];
//   }

//   newObj[gradeValue].push(obj);
// }

// console.log(newObj);

// -------------------------------------

// 8. Viết một constructor function Shape chứa một thuộc tính color.
// Sau đó, tạo hai constructor functions Circle và Rectangle kế thừa từ Shape.
// Mỗi constructor function này nên có một phương thức getArea() để tính diện tích của hình tròn và hình chữ nhật.

// ANSWER

// function Shape(obj) {
//   this.obj = obj;
//   this.getArea = function () {
//     if (this.obj.isCircle) {
//       return Math.PI * this.obj.radius ** 2;
//     }
//     return this.obj.length * this.obj.width;
//   };
// }

// function Circle(radius) {
//   this.radius = radius;
//   Shape.call(this, { isCircle: true, radius: this.radius });
// }

// Circle.prototype = Object.create(Shape.prototype);

// function Rectangle(length, width) {
//   this.length = length;
//   this.width = width;
//   Shape.call(this, {isCircle: false, length: this.length, width: this.width});
// }

// Rectangle.prototype = Object.create(Shape.prototype);

// const circleArea = new Circle(5);
// console.log(circleArea.getArea());

// const rectangleArea = new Rectangle(10, 5);
// console.log(rectangleArea.getArea())

// -------------------------------------
// Khó vcl

// 8. Cho 1 mảng chứa các ký tự '(', ')', '{', '}', '[' and ']'
// Một string đúng khi: Một mở ngoặc phải được đóng bởi một đóng ngoặc cùng loại
// Một mở ngoặc phải được đóng đúng vị trí
// Gợi ý, sử dụng Object và mảng
// Input: s = "()"
// Output: true

// Input: s = "()[]{}"
// Output: true

// Input: s = "(]"
// Output: false

// Input: s = "(])"
// Output: false

// Input: s = "([{}])[]"
// Output: true

// ANSWER

const s = "([{}])[]";
// const convertedS = s.split("");

const validObj = {
  ")": "(",
  "]": "[",
  "}": "{",
};

const openBrackets = Object.values(validObj);
const result = [];

for (const value of s) {
  if (closeBrackets.indexOf(value) !== -1) {
    if (validObj[value] === result[result.length - 1]) {
      result.pop();
    } else {
      result.push(value);
    }
  } else {
    // [(]
    result.push(value);
  }
}

for (const value of s) {
  if (
    openBrackets.indexOf(value) !== -1 ||
    result[result.length - 1] !== validObj[value]
  ) {
    result.push(value);
    continue;
  }
  if (result[result.length - 1] === validObj[value]) {
    result.pop();
  }
}

console.log(result.length === 0);

// -------------------------------------
