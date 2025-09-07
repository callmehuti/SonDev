// 1. Write a JavaScript program to list the properties of a JavaScript object.

// const student = {
//   name: "David Rayy",
//   sclass: "VI",
//   rollno: 12,
// };

// const school = "NDH";

// const keyList = Object.keys(student);
// console.log(keyList);

// for (const key in student) {
//   console.log(typeof key);
// }

// function isObject(obj) {
//   const type = typeof obj;
//   console.log(type);
//   if (obj) {
//     console.log("re");
//   }
//   if (!!obj) {
//     console.log("!!re");
//   }
//   console.log(!!obj);
//   return type === "function" || (type === "object" && !!obj);
// }

// console.log(isObject(school));

// 2. Write a JavaScript program to delete the rollno property from the following object. Also print the object before or after deleting the property

// const student = {
//   name: "David Rayy",
//   sclass: "VI",
//   rollno: 12,
// };

// console.log(student);
// delete student.rollno;
// console.log(student);

// 3. Write a JavaScript program to get the length of a JavaScript object.

const student = {
  name: "David Rayy",
  sclass: "VI",
  rollno: 12,
};

// const entriesObj = Object.entries(student);
// let objLength = 0;
// for (const size in entriesObj) {
//   objLength++;
// }
// console.log(`Length of an object is ${objLength}`);

let objSize = 0;
for (const key in student) {
  if (student.hasOwnProperty(key)) objSize++;
}
// console.log(`Length of an object is ${objSize}`);

// 4. Write a JavaScript program to display the reading status (i.e. display book name, author name and reading status) of the following books.
const library = [
  {
    author: "Bill Gates",
    title: "The Road Ahead",
    readingStatus: true,
  },
  {
    author: "Steve Jobs",
    title: "Walter Isaacson",
    readingStatus: true,
  },
  {
    author: "Suzanne Collins",
    title: "Mockingjay: The Final Book of The Hunger Games",
    readingStatus: false,
  },
];

// for...in -> 0 1 2
// for...of -> return each object in the given array

// for (const index in library) {
//   // console.log(value);
//   console.log(library[index].author);
// }

// for (const eachObj of library) {
//   if(eachObj.readingStatus) {
//     console.log(`The Book named ${eachObj.title} of ${eachObj.author} has already read`);
//   } else {
//     console.log(`The Book named ${eachObj.title} of ${eachObj.author} has not read yet`);
//   }
// }

// 5. Write a JavaScript program to get the volume of a cylindrical with four decimal places using object classes.
// Volume of a cylinder : V = πr^2h
// where r is the radius and h is the height of the cylinder.

// function calCylinder(radius, height) {
//   this.radius = radius;
//   this.height = height;
// }

// calCylinder.prototype.Volume = function () {
//   return Math.PI * this.height * this.radius * this.radius;
// };

// let cyl = new calCylinder(2, 7);
// console.log(cyl.Volume().toFixed(4));

/* 6. Write a bubble sort algorithm in JavaScript.
Note : Bubble sort is a simple sorting algorithm that works by repeatedly stepping through the list to be sorted,
Sample Data: [6, 4, 0, 3, -2, 1]
Expected Output : [-2, 0, 1, 3, 4, 6]
*/

const arr = [6, 4, 0, 3, -2, 1];
// const arr2 = [1, 2, 3, 4, 5, 6];

function bubbleSorting() {
  console.log("origin arr", arr);
  for (let index = 0; index < arr.length; index++) {
    console.log(arr[index]);
    for (let index2 = 0; index2 < arr.length; index2++) {
      if (arr[index2] > arr[index2 + 1]) {
        let tempoVal = arr[index2];
        arr[index2] = arr[index2 + 1];
        arr[index2 + 1] = tempoVal;
      }
    }
    console.log(arr);
  }
  return arr;
}

// console.log(bubbleSorting(arr));

/*
Write a JavaScript program that returns a subset of a string.
Sample Data: dog // 012
Expected Output: ["d", "do", "dog", "o", "og", "g"]
*/

const stringInput = "dog";
// slice

let doSubset = [];

function subsetString(stringInput) {
  for (let i = 0; i < stringInput.length; i++) {
    for (let j = i + 1; j <= stringInput.length; j++) {
      doSubset.push(stringInput.slice(i, j));
    }
  }
}

// 01 -> d, 02 -> do, 03 -> dog
// 11 -> "", 12 -> o, 13 -> og
// 21 -> "", 22 -> "", 23 -> g

subsetString(stringInput);
// console.log(doSubset);

/*
Write a JavaScript program to create a clock.
Note: The output will come every second.
Expected Console Output :
"14:37:42"
"14:37:43"
"14:37:44"
"14:37:45"
"14:37:46"
"14:37:47"
*/

let hours = 23;
let minutes = 59;
let seconds = 55;

// setInterval((clock) => {
//   if (seconds === 59) {
//     minutes += 1;
//     seconds = 0;
//   }
//   if (minutes === 60) {
//     hours += 1;
//     minutes = 0;
//   }
//   if (hours === 24) {
//     hours = 0;
//   }
//   seconds++;
//   // console.log(`${hours}:${minutes}:${seconds}`);
// }, 1000);

Object.getOwnPropertyNames(Array);
console.log("Object.getOwnPropertyNames(Array);: ", Object.getOwnPropertyNames(Array));

Object.keys(Array);
console.log("Object.keys(Array);: ", Object.keys(Array));


// array.length
// array.name
// arr.prototype

function FindAllMethods(obj) {
  return Object.getOwnPropertyNames(obj).filter(function (property) {
    return typeof obj[property] == "function";
  });
}
//above code finds methods only
//Following code finds both properties and methods
// console.log(FindAllMethods(Math));
// console.log(FindAllMethods(Array));
function all_properties(obj) {
  return Object.getOwnPropertyNames(obj);
}

// console.log(all_properties(Math));

// console.log(all_properties(Array));
