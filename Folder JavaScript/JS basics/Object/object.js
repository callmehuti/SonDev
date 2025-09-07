// 17: Tìm số lần xuất hiện của mỗi phần tử và sắp xếp chúng theo thứ tự giảm dần
// Input: [1, 2, 2, 3, 3, 3, 4]
const arr17 = [1, 2, 2, 3, 3, 3, 4];

const obj17 = {};

for (const value of arr17) {
  if(obj17[value] === undefined) {
    obj17['element'] = value;
  }
}
console.log(obj17);
for (const property in obj17) {
  console.log(property);
}

// Output: [{ element: 3, count: 3 }, { element: 2, count: 2 }, { element: 4, count: 1 }, { element: 1, count: 1 }]
//-------------------------------------

// Dễ
// 1. Copy Obj
// Input { name: "John",  address: { street: "123 Main St", city: "New York" } };

const obj1 = {
  name: "John",
  age: 37,
  address: { street: "123 Main St", city: "New York" },
};

let copyObj = {};

for (const key in obj1) {
  // name
  console.log(key);
  if (obj1[key] === "John") {
    // do sth
    console.log("have value");
  }
  // create a new property
  // copyObj[key] = obj1[key];
}

console.log(obj1);

// for (const key in obj1) {
//   console.log("key----", key);
//   console.log("-----");

//   console.log("copyObj[key]", copyObj[key]);
//   console.log("obj1[key]", obj1[key]);
//   console.log("-----");

//   copyObj[key] = obj1[key];

//   console.log("-----");
//   console.log("copyObj[key]", copyObj[key]);
//   console.log("obj1[key]", obj1[key]);
//   console.log("-----");
// }

// console.log(copyObj);

let copyObj11 = { ...obj1 };
// console.log(copyObj11);

// Output { name: "John",  address: { street: "123 Main St", city: "New York" } };
// -------------------------------------

// 2. Return an array containing the keys of an object.
// Input: { make: "Toyota", model: "Camry", year: 2022 };

const obj2 = { make: "Toyota", model: "Camry", year: 2022 };
const arr = [];

for (const key in obj2) {
  arr.push(key);
}

const arr2 = Object.keys(obj2);
const arr3 = Object.values(obj2);

// console.log(arr2);
// console.log(arr3);

// Output: ["make", "model", "year"]
// -------------------------------------

// Bình thường
// 3. Create a function that takes an object and returns a new object with the keys and values swapped.
// Input: { a: 1, b: 2, c: 3 }
const obj3 = { a: 1, b: 2, c: 3 };
const newObj3 = {};

// const keyObj3 = Object.keys(obj3);
// const valuesObj3 = Object.values(obj3);

for (const key in obj3) {
  newObj3[obj3[key]] = key;
}

// newObj3.name = "hung tin";
// newObj3["age"] = "26";

// console.log(newObj3);

// Output: { 1: "a", 2: "b", 3: "c" }
// -------------------------------------

//Khó
// 4. Create a function that compares two objects to check if they have the same key-value pairs.

// const obj4 = { a: 1, b: 2, c: 3 };
// const obj4compare = { a: 1, b: 2, c: 3 };
// let checkingFlag = true;

for (const keyCompare in obj4compare) {
  if (key === keyCompare && obj4[key] !== obj4compare[keyCompare]) {
    checkingFlag = false;
    break;
  }
}

//   if (checkingFlag === false) break;
// }
// console.log(checkingFlag);

function checkingPairs() {
  const keyObj4 = Object.keys(obj4);
  const keyCompare = Object.keys(obj4compare);

  if (keyObj4.length !== keyCompare.length) {
    checkingFlag = false;
  }
  for (const key of keyObj4) {
    if (keyCompare.indexOf(key) === -1) {
      checkingFlag = false;
    }
  }

  if (checkingFlag === false) return checkingFlag;
}

for (const key in obj4) {
  if (obj4compare[key] !== obj4[key]) {
    checkingFlag = false;
    break;
  }
}

// console.log(obj4compare.b);
// console.log(checkingFlag);

// Input: { a: 1, b: 2 }, { b: 2, a: 1 }
// Output: true
// Input { a: 1, b: 2 }, { c: 3, a: 1, b: 2 }
// Output: false
// Input { a: 1, b: 2, c: 3 }, { a: 1, b: 2, c: 4 }
// Output: false
// -------------------------------------

// BREAKING HERE

// 5. Create a function that merges two objects into a single object.
// Input: { a: 1, b: 2 }, { b: 3, c: 4 }
const obj51 = { a: 1, b: 2 };
const obj52 = { b: 3, c: 4 };

// Spread syntax
// const mergeObj = {...obj51, ...obj52};

const mergeObj = {};
for (const key in obj51) {
  mergeObj[key] = obj51[key];
}
for (const key in obj52) {
  mergeObj[key] = obj52[key];
}

// console.log(mergeObj);

// Output: { a: 1, b: 3, c: 4 }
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
// -------------------------------------

// 7. Create a function that groups an array of objects by a specific key into a new object.

// Input
const students = [
  { name: "Alice", grade: "A" },
  { name: "Bob", grade: "B" },
  { name: "Charlie", grade: "A" },
];
const groupBy = "grade";

const result = {};

// console.log(students[1]["grade"]);

students.forEach((element) => {
  //  console.log("testing -----", element, index);
  const obj = element;
  const objValue = obj[groupBy];

  if (result[objValue] === undefined) {
    result[objValue] = [];
  }
  result[objValue].push(obj);
});

// console.log(result);

// {
//   A: []
//   A: [
//     { name: "Alice", grade: "A" }
//   ]
//   B: []
//   B: [
//     { name: "Bob", grade: "B" }
//   ]
//   A: [
//     { name: "Alice", grade: "A" },
//     { name: "Charlie", grade: "A" }
//   ]
// }

// Output: {
// A = []
//   A: [
//     { name: "Alice", grade: "A" },
//     { name: "Charlie", grade: "A" }
//   ],
//   B: [
//     { name: "Bob", grade: "B" }
//   ]
// }

// 8. Viết một constructor function Shape chứa một thuộc tính color.
// Sau đó, tạo hai constructor functions Circle và Rectangle kế thừa từ Shape.
// Mỗi constructor function này nên có một phương thức getArea() để tính diện tích của hình tròn và hình chữ nhật.

function Shape(obj) {
  this.obj = obj;
}

Shape.prototype.getArea = function () {
  // obj {isCircle, radius, length, width}
  if (this.obj.isCircle) {
    return Math.PI * this.obj.radius ** 2;
  }
  return this.obj.length * this.obj.width;
};

function Circle(radius) {
  this.radius = radius;
  Shape.call(this, { isCircle: true, radius: this.radius });
}

Circle.prototype = Object.create(Shape.prototype);

function Rectangle(length, width) {
  this.length = length;
  this.width = width;
  Shape.call(this, { isCircle: false, length: this.length, width: this.width });
}

Rectangle.prototype = Object.create(Shape.prototype);

// const checkCircle = new Circle(5);
// console.log(checkCircle.getArea());

// const checkRectangle = new Rectangle(4, 6);
// console.log(checkRectangle.getArea());

// -------------------------------------
// Khó vcl

// 8. Cho 1 mảng chứa các ký tự '(', ')', '{', '}', '[' and ']'
// Một string đúng khi: Một mở ngoặc phải được đóng bởi một đóng ngoặc cùng loại
// Một mở ngoặc phải được đóng đúng vị trí
// Gợi ý, sử dụng Object và mảng

const isValid = {
  ")": "(",
  "]": "[",
  "}": "{",
};

const openBracket = [];

// input: string
// split -> array
// idea: convert it to array, loop to clarify

inputString = "()[]{}";
const converToArr = inputString.split("");
// ( ) [ ] { }
for (let value of converToArr) {
  // ( )
  if (value === ")" || value === "]" || value === "}") {
    if (isValid[value] === openBracket[openBracket.length - 1]) {
      // ()
      openBracket.pop();
    }
  } else {
    // openBracket = (
    openBracket.push(value);
  }
}

// console.log(openBracket.length === 0);

// console.log(isValid);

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
