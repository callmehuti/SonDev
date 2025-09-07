// Dễ
// 1. Copy Obj
// Input { name: "John",  address: { street: "123 Main St", city: "New York" } };
// Output { name: "John",  address: { street: "123 Main St", city: "New York" } };

// const obj = {
//   name: "John",
//   address: { street: "123 Main St", city: "New York" },
// };

// const newObj = {...obj};

// console.log("obj: ", obj);
// newObj.name = "Hung Tin";
// console.log("newObj: ", newObj);

// const copiedObj = (obj) => {
//   for (const value in obj) {
//     newObj[value] = obj[value];
//   }
//   return newObj;
// };

// copiedObj(obj);
// newObj.name = "Hung Tin";
// console.log("obj: ", obj);
// console.log("newObj: ", newObj);

// -------------------------------------

// 2. Return an array containing the keys of an object.
// Input: { make: "Toyota", model: "Camry", year: 2022 };
// Output: ["make", "model", "year"]

// const obj = { make: "Toyota", model: "Camry", year: 2022 };

// console.log(Object.keys(obj));

// const arrKey = [];
// for (const key in obj) {
//   arrKey.push(key);
// }
// console.log(arrKey);

// -------------------------------------

// Bình thường
// 3. Create a function that takes an object and returns a new object with the keys and values swapped.
// Input: { a: 1, b: 2, c: 3 }
// Output: { 1: "a", 2: "b", 3: "c" }

// const obj = { a: 1, b: 2, c: 3 };

// const swappedValue = (obj) => {
//   const newObj = {};
//   for (const key in obj) {
//     newObj[obj[key]] = key;
//   }
//   console.log(newObj);
//   return newObj;
// };
// console.log("obj: ", obj);
// swappedValue(obj);

// -------------------------------------

//Khó
// 4. Create a function that compares two objects to check if they have the same key-value pairs.
// Input: { a: 1, b: 2 }, { b: 2, a: 1 }
// Output: true
// Input { a: 1, b: 2 }, { c: 3, a: 1, b: 2 }
// Output: false
// Input { a: 1, b: 2, c: 3 }, { a: 1, b: 2, c: 4 }
// Output: false

// const obj1 = { a: 1, b: 2, c: 3 };
// const obj2 = { a: 1, b: 3, c: 3 };
// console.log(obj1);
// console.log(obj2);
// // for (const [key, value] of Object.entries(obj1)) {
// //   console.log(`${key}: ${value}`);
// // }

// const compareObj = (obj1, obj2) => {
//   const key1 = Object.keys(obj1);
//   const key2 = Object.keys(obj2);

//   let isSame = true;

//   for (const value of key1) {
//     // includes -> return true false
//     if (!key2.includes(value)) {
//       // isSame = false;
//       // return false no need the above line right?
//       break;
//     }
//     if (obj1[value] !== obj2[value]) {
//       isSame = false;
//       break;
//     }
//   }

//   if (key1.length !== key2.length) {
//     isSame = false;
//   }

//   return console.log(isSame);
// };

// compareObj(obj1, obj2);

// -------------------------------------

// 5. Create a function that merges two objects into a single object.
// Input: { a: 1, b: 2 }, { b: 3, c: 4 }
// Output: { a: 1, b: 3, c: 4 }

// const obj1 = { a: 1, b: 2 };
// const obj2 = { b: 3, c: 4 };
// const mergedObj = {};

// CASE 1

// const mergeObj = (obj1, obj2) => {
//   for (const [key, value] of Object.entries(obj1)) {
//     console.log(key, value);
//     mergedObj[key] = value;
//   }
//   for (const [key, value] of Object.entries(obj2)) {
//     mergedObj[key] = value;
//   }
//   return mergedObj;
// };

// mergeObj(obj1, obj2);
// console.log(mergedObj);

// CASE 2

// const mergeObj = (obj1, obj2) => {
//   for (const key in obj1) {
//     mergedObj[key] = obj1[key];
//   }
//   for (const key in obj2) {
//     mergedObj[key] = obj2[key];
//   }
//   return mergedObj;
// };

// mergeObj(obj1, obj2);
// console.log(mergedObj);

// CASE 3

// const mergeObj = (obj1, obj2) => {
//   // if use this, no need to declare a variable above
//   const mergedObj = Object.assign({}, obj1, obj2);
//   return console.log(mergedObj);
// }

// mergeObj(obj1, obj2);

// CASE 4

// const mergeObj = (obj1, obj2) => {
//   Object.keys(obj1).forEach(key => {
//     mergedObj[key] = obj1[key];
//   })
//   Object.keys(obj2).forEach(key => {
//     mergedObj[key] = obj2[key];
//   })
//   return console.log(mergedObj);
// }

// mergeObj(obj1, obj2);

// -------------------------------------

// 6. Create a function that merges two objects into a single object.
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

// const arrObj = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "Charlie" },
// ];

// // CASE 1

// const newObj = {};

// const changedValueObj = (arrObj) => {
//   for (const obj of arrObj) {
//     const idKey = obj.id;
//     newObj[idKey] = obj;
//   }
//   return console.log(newObj);
// };

// changedValueObj(arrObj);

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

const students = [
  { name: "Alice", grade: "A" },
  { name: "Bob", grade: "B" },
  { name: "Charlie", grade: "A" },
];

const groupBy = "grade";
const resultObj = {};

const groupByFunction = (arrObj) => {
  // const resultObj = {key: []};
  for (const obj of arrObj) {
    const keyGrade = obj[groupBy];
    if (resultObj[keyGrade] === undefined) {
      resultObj[keyGrade] = [];
    }
    resultObj[keyGrade].push(obj);
  }

  return console.log(resultObj);
};

groupByFunction(students);

// -------------------------------------

// 8. Viết một constructor function Shape chứa một thuộc tính color.
// Sau đó, tạo hai constructor functions Circle và Rectangle kế thừa từ Shape.
// Mỗi constructor function này nên có một phương thức getArea() để tính diện tích của hình tròn và hình chữ nhật.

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
