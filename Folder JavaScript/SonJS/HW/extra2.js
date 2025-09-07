/*
1.Viết một hàm để so sánh sâu (deep comparison) giữa hai object, kiểm tra xem chúng có giống nhau không (bao gồm cả các object lồng nhau). 
const obj1 = { a: 1, b: { c: 2, d: { e: 3 } } };
const obj2 = { a: 1, b: { c: 2, d: { e: 3 } } };

function deepEqual(obj1, obj2) {

}

console.log(deepEqual(obj1, obj2));

*/

// ANSWER

// const obj1 = { a: 1, b: { c: 2, d: { e: 3 } } };
// const obj2 = { a: 2, b: { c: 2, d: { e: 3 } } };

// function deepEqual(obj1, obj2) {
//   let flag = true;
//   // is an object ?
//   // is not an object
//   // is an object but is undefined or not?
//   // is an object but has different values

//   // a:, b: {c:, d: {e: }}
//   for (const key in obj1) {
//     if (obj2[key] === undefined) {
//       flag = false;
//       break;
//     }
//     if (typeof obj1[key] === "object" && typeof obj2[key] === "object") {
//       flag = deepEqual(obj1[key], obj2[key]);
//       continue;
//     }
//     if (obj1[key] !== obj2[key]) {
//       flag = false;
//       break;
//     }
//   }

//   return flag;
// }

// console.log(deepEqual(obj1, obj2));

// -------------------------------------

/*
2. Viết một hàm để tạo một bản sao của một object mà không thay đổi object gốc.
const originalObject = { a: 1, b: { c: 2 } };

function cloneObject(obj) {

}

console.log(cloneObject(obj1));

*/

// ANSWER

const originalObject = { a: 1, b: { c: 2 , d: {e: 5}} };

function cloneObject(obj) {
  const copiedObj = {};

  // a: b: {c: }
  for (const key in obj) {
    // if (obj[key] === undefined) break;
    if (typeof obj[key] === "object") {
      copiedObj[key] = cloneObject(obj[key]);
      continue;
    }
    copiedObj[key] = obj[key];
  }

  return copiedObj;
}

const testingObj = cloneObject(originalObject);
testingObj.a = 15;
testingObj.b.c = 200;
testingObj.b.d.e = 20;

console.log("originalObject: ", originalObject);
console.log("-----");
console.log(testingObj);

// -------------------------------------

/*
3. Tạo một hàm queryObject để thực hiện truy vấn đơn giản trên một object, trả về các giá trị của các thuộc tính được chỉ định.
const person = { name: 'Alice', age: 30, city: 'Wonderland' };

const result = queryObject(person, ['name', 'city']);

console.log(result); // { name: 'Alice', city: 'Wonderland' }

*/

// ANSWER

const person = { name: "Alice", age: 30, city: "Wonderland" };

function queryObject(obj, arrQuery) {
  const resultObj = {};

  // // name, city
  // for (const value of arrQuery) {
  //   if (obj[value] === undefined) continue;
  //   resultObj[value] = obj[value];
  // }

  return arrQuery.reduce((resultObj, value) => {
    resultObj[value] = obj[value];
    return resultObj;
  }, resultObj);
}

const result = queryObject(person, ["name", "city"]);

console.log(result); // { name: 'Alice', city: 'Wonderland' }

// -------------------------------------

/*
4. Viết một hàm để làm phẳng (flatten) một object lồng nhau.

const nestedObject = { a: { b: { c: 1, d: 2 } }, e: 3 };

const flattenedObject = flattenObject(nestedObject);

console.log(flattenedObject); // { 'a.b.c': 1, 'a.b.d': 2, e: 3 }

*/

// ANSWER

/*
 a: {
  b: {
    c: 1,
    d: 2
  },
 },

 e: 3
*/

// function flattenObject(obj) {
//   const result = {};

//   Object.keys(obj).forEach((key) => {
//     if (obj[key] !== undefined && typeof obj[key] === "object") {
//       for (const key2 in obj[key]) {
//         for (const key3 in obj[key][key2]) {
//           const objValueLv3 = obj[key][key2][key3];
//           const newKey = `${key}.${key2}.${key3}`;
//           result[newKey] = objValueLv3;
//         }
//       }
//     } else {
//       result[key] = obj[key];
//     }
//   });
//   return result;
// }
// const flattenedObject = flattenObject(nestedObject);
// console.log(flattenedObject); // { 'a.b.c': 1, 'a.b.d': 2, e: 3 }

// const nestedObject = { a: { b: { c: 1, d: 2 } }, e: {f: 10, g: {m: {v: 1}, k: {x: 5}}}, z: 2 };
// // nestedObject.a.b.c
// const result = {};
// // {a: { b: { c: 1, d: 2 } }, }

// function flattenObject(nestedObject = {}, prevKey = "") {
//   // b: { c: 1, d: 2 } }
//   // { c: 1, d: 2 }
//   // c: 1

//   for (const key in nestedObject) {
//     const newKey = prevKey ? `${prevKey}.${key}` : key; // a.b.c // a.b.d
//     if (typeof nestedObject[key] === "object") {
//       // { b: { c: 1, d: 2 } }
//       flattenObject(nestedObject[key], newKey);
//       continue;
//     }
//     result[newKey] = nestedObject[key];
//     // result[a.b.c] = nestedObject[d] = 2
//   }
// }

// flattenObject(nestedObject); // default parameter
// console.log(result);

// // -------------------------------------

// // Test key

// // const nestedObject = { a: { b: { c: 1, d: 2 } }, e: 3 };

// for (const key in nestedObject) {
//   console.log(nestedObject[key]);
//   for (const key2 in nestedObject[key]) {
//     console.log("---", key, key2);
//     console.log("2 keys", nestedObject[key][key2]);
//     for (const key3 in nestedObject[key][key2]) {
//       console.log("key3: ", key3);
//     }
//   }
// }
// console.log(nestedObject.a.b);

// -------------------------------------

/*
5. Viết một hàm để so sánh hai object và trả về một object mới chứa các thay đổi giữa chúng.

const obj1 = { a: 1, b: 2, c: 3 };
const obj2 = { b: 2, c: 4, d: 5 };

const diffObject = diffObjects(obj1, obj2);

console.log(diffObject); // { removed: ['a'], added: ['d'], updated: { b: { from: 2, to: 2 }, c: { from: 3, to: 4 } } }

*/

// ANSWER

// const obj1 = { a: 1, b: 2, c: 3 };
// const obj2 = { b: 2, c: 4, d: 5 };

// function diffObjects(obj1, obj2) {
//   const result = { removed: [], added: [], updated: {} };
//   const key1 = Object.keys(obj1);
//   const key2 = Object.keys(obj2);

//   for (const key of key1) {
//     if (!key2.includes(key)) {
//       result.removed.push(key);
//       continue;
//     }
//     if (obj1[key] !== obj2[key]) {
//       result.updated[key] = { "from-obj1": obj1[key], "to-obj2": obj2[key] };
//       continue;
//     }
//     result.updated[key] = { "from-obj1": obj1[key], "to-obj2": obj2[key] };
//   }

//   for (const key of key2) {
//     if (!key1.includes(key)) {
//       result.added.push(key);
//     }
//   }

//   return result;
// }

// const diffObject = diffObjects(obj1, obj2);

// console.log(diffObject); // { removed: ['a'], added: ['d'], updated: { b: { from: 2, to: 2 }, c: { from: 3, to: 4 } } }

// -------------------------------------

/*
6. Viết một hàm để kiểm tra xem một object có tuân thủ một schema cụ thể hay không.

const user = { name: 'John', age: 25, email: 'john.doe@example.com' };

const userSchema = { name: 'string', age: 'number', email: 'string' };

const isValid = validateObjectAgainstSchema(user, userSchema);

console.log(isValid);

*/

// ANSWER

// const user = { name: "John", age: 'Son', email: "john.doe@example.com" };

// const userSchema = { name: "string", age: "number", email: "string" };

// function validateObjectAgainstSchema(user, userSchema) {
//   for (const key in userSchema) {
//     if (!user.hasOwnProperty(key)) return false;
//     if (typeof user[key] !== userSchema[key]) return false;
//   }
//   return true;
// }

// const isValid = validateObjectAgainstSchema(user, userSchema);

// console.log(isValid);

// -------------------------------------

/*
7. Viết một hàm nhận vào một object và một chuỗi lệnh tính toán để xử lý tuần tự các thao tác trên object 

const inputObject = { a: 1, b: 2, c: 3 } ;
const commands = ["sum a.b", "sub c.a", "multi b.c", "div c.a"];

const processedObject = processObject(inputObject, commands);

console.log(processedObject); // { sum: 3, sub: 2, multi: 6, div: 2}

*/

// ANSWER

// const inputObject = { a: 1, b: 2, c: 3 };
// const commands = ["sum a.b", "sub c.a", "multi b.c", "div c.a"];
// const calculation = {
//   sum: (a, b) => a + b,
//   sub: (a, b) => a - b,
//   multi: (a, b) => a * b,
//   div: (a, b) => a / b,
// };

// function processObject(inputObject, commands) {
//   const result = {};
//   for (const value of commands) {
//     const splitStr = value.split(" "); // a.b c.a b.c c.a
//     const command = splitStr[0]; // sum sub multi div
//     const commandValue = splitStr[1];
//     const splitDot = commandValue.split(".");

//     const splitDot0 = splitDot[0];
//     const splitDot1 = splitDot[1];

//     result[command] = calculation[command](
//       inputObject[splitDot0],
//       inputObject[splitDot1]
//     );
//   }
//   return result;
// }

// function processObject(inputObject, commands) {
//   const result = {};
//   for (const value of commands) {
//     // Destructuring
//     const [command, commandValue] = value.split(" "); // []
//     const [splitDot0, splitDot1] = commandValue.split(".");
//     const firstValue = inputObject[splitDot0];
//     const secondValue = inputObject[splitDot1];
//     const calculationFunction = calculation[command];
//     result[command] = calculationFunction(firstValue, secondValue);
//   }
//   return result;
// }

// const processedObject = processObject(inputObject, commands);

// console.log(processedObject); // { sum: 3, sub: 2, multi: 6, div: 2}

// -------------------------------------

/*
8. Viết một hàm nhận vào một object và một schema chuyển đổi để tạo một object mới dựa trên quy tắc đã được định nghĩa trong schema.

const inputObject = { name: 'John', age: 25, email: 'john.doe@example.com' };

const schema = {
  fullName: 'name',
  yearsOld: 'age',
  contact: { email: 'email', phone: 0451961912 },
};

const transformedObject = transformObject(inputObject, schema);

console.log(transformedObject); // { fullName: 'John', yearsOld: 25, contact: { email: 'john.doe@example.com' } }

*/

// ANSWER
// -------------------------------------

/*
9. Viết một hàm để đổi tên một hoặc nhiều thuộc tính trong một object.

const inputObject = { name: 'John', age: 25, email: 'john.doe@example.com' };

const renamedObject = renameObjectProperties(inputObject, { name: 'fullName', age: 'yearsOld' });

console.log(renamedObject); // { fullName: 'John', yearsOld: 25, email: 'john.doe@example.com' }

*/

// -------------------------------------

/*
10. Viết một hàm để loại bỏ các object trùng lặp từ một mảng objects.

const arrayOfObjects = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Jane' },
  { id: 1, name: 'John' },
  { id: 3, name: 'Bob' },
];

const deduplicatedArray = deduplicateObjects(arrayOfObjects, 'id');

console.log(deduplicatedArray); // [ { id: 1, name: 'John' }, { id: 2, name: 'Jane' }, { id: 3, name: 'Bob' } ]

*/

// -------------------------------------
