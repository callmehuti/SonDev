// Dễ
// 1. Copy Obj
// Input { name: "John",  address: { street: "123 Main St", city: "New York" } };
// Output { name: "John",  address: { street: "123 Main St", city: "New York" } };

// ANSWER

// const obj1 = {
//   name: "John",
//   address: { street: "123 Main St", city: "New York" },
// };

// const obj2 = Object.assign({}, obj1);
// const obj2 = {...obj1};

// const obj2 = {};
// for (const key in obj1) {
//   obj2[key] = obj1[key];
// }

// console.log(obj2);

// -------------------------------------

// 2. Return an array containing the keys of an object.
// Input: { make: "Toyota", model: "Camry", year: 2022 };
// Output: ["make", "model", "year"]

// ANSWER

// const obj1 = { make: "Toyota", model: "Camry", year: 2022 };

// const arr = Object.keys(obj1);

// const arr = [];
// for (const key in obj1) {
//   arr.push(key);
// }

// console.log(arr);

// -------------------------------------

// Bình thường
// 3. Create a function that takes an object and returns a new object with the keys and values swapped.
// Input: { a: 1, b: 2, c: 3 }
// Output: { 1: "a", 2: "b", 3: "c" }

// ANSWER

// const obj1 = { a: 1, b: 2, c: 3 };
// const obj2 = {};
// const swapKeyValues = (obj) => {
//   for (const key in obj) {
//     obj2[obj[key]] = key;
//   }
//   return obj2;
// };

// swapKeyValues(obj1);
// console.log(obj2);

// -------------------------------------

//Khó
// 4. Create a function that compares two objects to check if they have the same key-value pairs.
// Input: { a: 1, b: 2 }, { b: 2, a: 1 }
// Output: true
// Input { a: 1, b: 2 }, { c: 3, a: 1, b: 2 }
// Output: false
// Input { a: 1, b: 2, c: 3 }, { a: 1, b: 2, c: 4 }
// Output: false

// ANSWER

// const compareObjs = (obj1, obj2) => {
//   // check size ->
//   // check value of each key

//   if (Object.keys(obj1).length !== Object.keys(obj2).length) return false;
//   for (let key in obj1) {
//     if (!(key in obj2)) return false;
//     if (obj1[key] !== obj2[key]) return false;
//   }

//   return true;
// };

const obj1 = { a: 1, b: 2, c: 3 };
// const obj2 = { a: 1, d: 2, c: 3 };

// console.log(compareObjs(obj1, obj2));

// -------------------------------------

// 5. Create a function that merges two objects into a single object.
// Input: { a: 1, b: 2 }, { b: 3, c: 4 }
// Output: { a: 1, b: 3, c: 4 }

// ANSWER
// const obj1 = { a: 1, b: 2 };
// const obj2 = { b: 3, c: 4 };

// const mergedObjs = (obj1, obj2) => {
//   // const mergedObj = Object.assign({}, obj1, obj2);
//   // const mergedObj = { ...obj1, ...obj2 };
//   const mergedObj = {};

//   for (const key in obj1) {
//     mergedObj[key] = obj1[key];
//   }

//   for (const key in obj2) {
//     mergedObj[key] = obj2[key];
//   }

//   return mergedObj;
// };

// console.log(mergedObjs(obj1, obj2));

// -------------------------------------

// 6. Create a function that merges two objects into a single object.
// Input: [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "Charlie" }
// ];
// Output: {
//   1: { id: 1, name: "Alice" },
//   2: { id: 2, name: "Bob" },˜
//   3: { id: 3, name: "Charlie" }
// }

// ANSWER

// const arr1 = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "Charlie" },
// ];

// // arr1.forEach(eachObj => {
// //   console.log(eachObj);
// // })

// const mergingObj = (arr) => {
//   const obj = {};
//   arr.forEach((eachObj) => {
//     for (const key in eachObj) {
//       obj[eachObj.id] = eachObj;
//     }
//   });
//   return obj;
// };

// console.log(mergingObj(arr1));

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

// for (const student of students) {
//   const groupBy = "grade";
//   // console.log(student);
//   console.log(student[groupBy]);
// }

// const groupObj = (students) => {
//   const groupBy = "grade";
//   const obj = {};
//   for (const student of students) {
//     key = student[groupBy];
//     if (!obj[key]) {
//       obj[key] = [];
//     }
//     obj[key].push(student);
//   }
//   return obj;
// };

// const groupBy = "grade";
// const groupObj2 = (students, key) => {
//   const obj = {};
//   students.forEach((student) => {
//     group = student[key];
//     if (!obj[group]) {
//       obj[group] = [];
//     }
//     obj[group].push(student);
//   })
//   return obj;
// };

// console.log(groupObj2(students, groupBy));

// -------------------------------------

// 8. Viết một constructor function Shape chứa một thuộc tính color.
// Sau đó, tạo hai constructor functions Circle và Rectangle kế thừa từ Shape.
// Mỗi constructor function này nên có một phương thức getArea() để tính diện tích của hình tròn và hình chữ nhật.

// ANSWER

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

// const checkPairs = (string) => {
//   const stack = [];
//   const openTag = ["(", "[", "{"];
//   const pairs = {
//     ")": "(",
//     "]": "[",
//     "}": "{",
//   };
//   for (let char of string) {
//     if (openTag.includes(char)) {
//       stack.push(char);
//     } else if (pairs[char]) {
//       const lastOpenTag = stack.pop();
//       if (pairs[char] !== lastOpenTag) return false;
//     }
//   }
//   console.log(stack);
//   return stack.length === 0;
// };

// s = "()[]{}";
// console.log(checkPairs(s));
