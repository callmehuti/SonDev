/*
1.Viết một hàm để so sánh sâu (deep comparison) giữa hai object, kiểm tra xem chúng có giống nhau không (bao gồm cả các object lồng nhau). 
const obj1 = { a: 1, b: { c: 2, d: { e: 3 } } };
const obj2 = { a: 1, b: { c: 2, d: { e: 3 } } };

function deepEqual(obj1, obj2) {
}

console.log(deepEqual(obj1, obj2));
*/

// ANSWER
function deepEqual(obj1, obj2) {
  let flag = true;

  for (const key in obj1) {
    // if value of obj2 is undefined, it means that obj2 values are not same to obj1 values.
    if (!obj2[key]) {
      flag = false;
      break;
    }

    if (typeof obj1[key] === "object" && typeof obj2[key] === "object") {
      flag = deepEqual(obj1[key], obj2[key]);
      continue;
    }

    if (obj1[key] !== obj2[key]) {
      flag = false;
      break;
    }
  }

  return flag;
}

const obj1 = { a: 1, b: { c: 2, d: { e: 2 } } };
const obj2 = { b: { c: 2, d: { e: 2 } }, a: 1 };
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

function cloneObject(obj) {
  let shadowObj = { ...obj };
  for (const key in obj) {
    if (typeof shadowObj[key] === "object") {
      if (shadowObj[key]) shadowObj[key] = cloneObject(obj[key]);
    }
  }

  shadowObj.b.c = 15;
  shadowObj.b.d.e = 20;
  shadowObj.a = 6;

  console.log(obj);
  console.log("----");
  console.log(shadowObj);
  return shadowObj;
}

const objQuestion2 = { a: 1, b: { c: 3, d: { e: 10 } } };
cloneObject(objQuestion2);

// -------------------------------------

/*
3. Tạo một hàm queryObject để thực hiện truy vấn đơn giản trên một object, trả về các giá trị của các thuộc tính được chỉ định.
const person = { name: 'Alice', age: 30, city: 'Wonderland' };

const result = queryObject(person, ['name', 'city']);

console.log(result); // { name: 'Alice', city: 'Wonderland' }
*/

// -------------------------------------

/*
4. Viết một hàm để làm phẳng (flatten) một object lồng nhau.

const nestedObject = { a: { b: { c: 1, d: 2 } }, e: 3 };

const flattenedObject = flattenObject(nestedObject);

console.log(flattenedObject); // { 'a.b.c': 1, 'a.b.d': 2, e: 3 }
*/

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
