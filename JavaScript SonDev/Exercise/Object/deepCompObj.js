/*
1.Viết một hàm để so sánh sâu (deep comparison) giữa hai object, kiểm tra xem chúng có giống nhau không (bao gồm cả các object lồng nhau). 
const obj1 = { a: 1, b: { c: 2, d: { e: 3 } } };
const obj2 = { a: 1, b: { c: 2, d: { e: 3 } } };

function deepEqual(obj1, obj2) {
}

console.log(deepEqual(obj1, obj2));
*/

// ANSWER

// same length ?
// same value type ?
// same value ?

// function deepEqual(obj1, obj2) {
//   const key1 = Object.keys(obj1);
//   const key2 = Object.keys(obj2);

//   if (key1.length !== key2.length) return false;

//   for (let key in obj1) {
//     // if (!key2.includes(key)) return false;
//     if (!obj2[key]) return false;
//     if (typeof obj2[key] === "object" && typeof obj1[key] === "object") {
//       return deepEqual(obj1[key], obj2[key]);
//     }
//     if (obj1[key] !== obj2[key]) return false;
//   }

//   return true;
// }

// const obj1 = { a: 1, b: { c: 2, d: { e: 3 } } };
// const obj2 = { a: 1, b: { c: 2, d: { e: 3 } } };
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

// Object Mutation
// Spread syntax ...
// Object.assign({}, obj1)

// Object.freeze to prevent mutation on a single object

// function cloneObject(obj) {
//   const newObj = { ...obj };
//   for (let key in obj) {
//     if (typeof newObj[key] === "object" && newObj[key]) {
//       newObj[key] = cloneObject(obj[key]);
//     }
//   }
//   return newObj;
// }

// const obj = { a: 1, b: { c: 2 } };

// const clonedObj = cloneObject(obj);

// clonedObj.a = 100;
// clonedObj.b.c = 200;

// console.log(obj);
// console.log(clonedObj);

// -------------------------------------

/*
3. Tạo một hàm queryObject để thực hiện truy vấn đơn giản trên một object, trả về các giá trị của các thuộc tính được chỉ định.
const person = { name: 'Alice', age: 30, city: 'Wonderland' };

const result = queryObject(person, ['name', 'city']);

console.log(result); // { name: 'Alice', city: 'Wonderland' }
*/

// ANSWER

// const person = { name: "Alice", age: 30, city: "Wonderland" };

// const queryObject = (person, arr) => {
//   const query = {};
//   for (let prop of arr) {
//     // to check if the property exists and has a truthy value (i.e., not null, undefined, false, 0, NaN, or an empty string).
//     if (person[prop]) {
//       query[prop] = person[prop];
//     }
//   }
//   return query;
// };

// const result = queryObject(person, ["name", "age"]);

// console.log(result); // { name: 'Alice', city: 'Wonderland' }

// -------------------------------------

/*
4. Viết một hàm để làm phẳng (flatten) một object lồng nhau.

const nestedObject = { a: { b: { c: 1, d: 2 } }, e: 3 };

const flattenedObject = flattenObject(nestedObject);

console.log(flattenedObject); // { 'a.b.c': 1, 'a.b.d': 2, e: 3 }
*/

// ANSWER


const flattenObject = (obj) => {
  const result = {};
    
  return result;
}

const nestedObject = { a: { b: { c: 1, d: 2 } }, e: 3 };
const flattenedObject = flattenObject(nestedObject);
console.log(flattenedObject); // { 'a.b.c': 1, 'a.b.d': 2, e: 3 }

// -------------------------------------

/*
5. Viết một hàm để so sánh hai object và trả về một object mới chứa các thay đổi giữa chúng.

const obj1 = { a: 1, b: 2, c: 3 };
const obj2 = { b: 2, c: 4, d: 5 };

const diffObject = diffObjects(obj1, obj2);

console.log(diffObject); // { removed: ['a'], added: ['d'], updated: { b: { from: 2, to: 2 }, c: { from: 3, to: 4 } } }
*/

// -------------------------------------

/*
6. Viết một hàm để kiểm tra xem một object có tuân thủ một schema cụ thể hay không.

const user = { name: 'John', age: 25, email: 'john.doe@example.com' };

const userSchema = { name: 'string', age: 'number', email: 'string' };

const isValid = validateObjectAgainstSchema(user, userSchema);

console.log(isValid);
*/

// -------------------------------------

/*
7. Viết một hàm nhận vào một object và một chuỗi lệnh tính toán để xử lý tuần tự các thao tác trên object 

const inputObject = { a: 1, b: 2, c: 3 } ;
const commands = ["sum a.b", "sub c.a", "multi b.c", "div c.a"];

const processedObject = processObject(inputObject, commands);

console.log(processedObject); // { sum: 3, sub: 2, multi: 6, div: 2}
*/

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
