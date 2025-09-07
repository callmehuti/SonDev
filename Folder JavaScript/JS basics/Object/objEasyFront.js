// primitive type
// non-primitive type | reference type

// same key come later will take precedence
// key with spaces or dash or with special character should be wrapped in quotes

const student = {
  id: 1,
  name: "Son Dang",
  isHero: true,
  "avg mark": 9,
};

// console.log(student.name);
// console.log(student["avg mark"]);

const key = "avg mark";

// update value of a key
student.name = "Hung Tin";

// simply set new key for object
student.age = 18;
student["mark"] = 10;

// remove a key
delete student.name;

// Primitive Type / Value Type: Boolean, Number, String, Null, Undefined, Symbol
// Reference Type: Object, Array, Function
// value type, the variable store the value
// const age = 18;
// |-----------------------|
// | age = 18              |
// |_______________________|

/* 
reference type, the variable store the address/ref of the value, so in this example
object value {name, age, ...} will be store at address 123456 (somewhere in the memory)
and the student variable just hold the address 123456 (that's why we call reference)
*/

const lecturer = {
  name: "Prakas Bhandari",
  age: 58,
};

// |-----------------------|        | ADDRESS: 123456       |
// | lecturer = 123456     | --->   | VALUE: {name, age...} |
// |_______________________|        |_______________________|

// ------------------------------------------------------------
// primitive type
const a = 5;
let b = a;
b = 10;

// |--------|   |-----------|
// | a = 5  |   | b = a = 5 |
// |________|   |___________|

// reference type
const student1 = { name: "Hung Tin Vo" };
const student2 = student1;
student2.name = "Khanh Hung";

// |----------------------|        | ADDRESS: 123456       |
// | student1 = 123456    | --->   | VALUE: {name}         |
// |______________________|        |_______________________|

// |------------------------------|           | ADDRESS: 123456       |
// | student2 = student1 = 123456 |   --->    | VALUE: {name}         |
// |______________________________|           |_______________________|

// console.log(student1.name);

// Pass by value vs Pass by reference
function changePrimitive(namePri, age) {
  namePri = "Khanh Hung";
  age = 25;
}

let namePri = "Hung Tin";
let agePri = 26;
changePrimitive(namePri, agePri);
// console.log(namePri, agePri);

// Pass by reference
function changeRef(studentRef) {
  studentRef.name = "Hung Tin";
  studentRef.age = 26;
}

const studentRef = {
  name: "Son Dang",
  age: 25,
};

changeRef(studentRef);
// console.log(studentRef.name);
// console.log(studentRef.age);

// ------------------------------------------------------------
// Property value short hand
const nameShortHand = "Hung Tin";
const ageShortHand = 18;

const studentShortHand = {
  nameShortHand: nameShortHand,
  ageShortHand: ageShortHand,
};

// shorthand
const studentSH = {
  nameShortHand,
  ageShortHand,
};

// console.log(studentSH);

// ------------------------------------------------------------
// Object Destructuring

const studentDestructuring = {
  name: "Hung Tin",
  age: "26",
};

// old way
// const name = student.name;
// const age = student.age;

// new way using object destructing
const { name, age } = student;

// ------------------------------------------------------------
// Clone object

const studentCloneObj = {
  name: "Hung Tin",
  age: "26",
};

const moreProps = {
  isHero: true,
  gender: "male",
};

// v1: using Object.assign()
const clonedStudent = Object.assign({}, studentCloneObj, moreProps);

// v2: using spread operator (shorter, easier to read)
const clonedStudent2 = {
  ...studentCloneObj,
  ...moreProps,
};
console.log(clonedStudent);
// console.log(clonedStudent2);

// ------------------------------------------------------------
// Deep clone object

const studentDeepClone = {
  name: "Hung Tin",
  age: "26",
  mark: {
    math: 10,
    english: 9,
  },
};

// console.log("studentDeepClone: ", studentDeepClone);

const deepClonedStudent = {
  ...studentDeepClone,
};

// deepClonedStudent.mark.math = 1;
// console.log(deepClonedStudent.mark.math);
// console.log("----------");
// console.log(studentDeepClone.mark.math);

// console.log("deepClonedStudent: ", deepClonedStudent);
// console.log("----------");

const deepClonedStudent2 = {
  ...studentDeepClone,
  mark: {
    ...studentDeepClone.mark,
  },
};

deepClonedStudent2.mark.math = 2;
console.log(deepClonedStudent2.mark.math);
console.log("----------");
console.log(studentDeepClone.mark.math);

// ------------------------------------------------------------
// Keys in Object

const university = {
  id: 4000,
  name: "QUT",
  address: "QLD, 4000",
};

// The Object.keys() static method returns an array of a given object's own enumerable string-keyed property names.
const keyList = Object.keys(university); // return an array ["id", "name", "address"]
for (let index = 0; index < keyList.length; index++) {
  // console.log("index is: ", index);
  const key = keyList[index];
  // console.log("key is: ", key);
  // console.log("value of key is: ", university[key]);
}

// console.log(keyList);

// Same to the way using forEach
Object.keys(university).forEach(key => {
  console.log("key is: ", key);
  console.log("value is: ", university[key]);
})
