/* 1.
We have a user profile with a name, lastname, age, profession and salary. And
we want to console log everything just like:
"My name is xxx xxx, i'm xxx years old. I work as xxx and make $xxx."
 */

const user = {
  firstName: "Hung Tin",
  lastName: "Vo",
  age: 26,
  profession: "student",
  salary: 0,
};

const result = `My name is ${user.firstName} ${user.lastName}, i'm ${user.age} years old. I work as ${user.profession} and make $${user.salary}`;

// console.log(result);

// console.log(
//   `My name is ${user.firstName} ${user.lastName}, i'm ${user.age} years old. I work as ${user.profession} and make $${user.salary}`
// );

/* 2.
  An object with of NBA players.
  const players = [
   {jersey:56,name:"Djounte Murray",position:"Point guard",PPG:2.6},
   {jersey:98,name:"Dennis Rodman",position:"Small Forward",PPG:10.8},
   {jersey:1,name:"Michael Jordan",position:"Small Forward",PPG:345.6},
   {jersey:2,name:"Lebron James",position:"Shooting Guard",PPG:26.7},
   {jersey:33,name:"Patrick Ewing",position:"Center",PPG:20.2}
  ]
  Now we need to loop the list , and generate new array for each and in addition we must round the RPG down. For example:
  “56 - Djounte Murray -- Position: Point guard -- RPP: 2”
 */

const players = [
  { jersey: 56, name: "Djounte Murray", position: "Point guard", PPG: 2.6 },
  { jersey: 98, name: "Dennis Rodman", position: "Small Forward", PPG: 10.8 },
  { jersey: 1, name: "Michael Jordan", position: "Small Forward", PPG: 345.6 },
  { jersey: 2, name: "Lebron James", position: "Shooting Guard", PPG: 26.7 },
  { jersey: 33, name: "Patrick Ewing", position: "Center", PPG: 20.2 },
];

// for (const player of players) {
//   if (player.PPG !== undefined) {
//     player.PPG = Math.floor(player.PPG);
//   }
// }

// console.log(players);

// players is not affected

// const newPlayers = [...players];
// then perfoming on that array

const newPlayers = [];

for (const player of players) {
  newPlayers.push({ ...player, PPG: Math.floor(player.PPG) });
}

// console.log(players);
// console.log("---------");
// console.log(newPlayers);

// using map

// const anotherPlayers = players.map((player) => ({
//   ...player,
//   PPG: Math.floor(player.PPG),
// }));

// console.log(anotherPlayers);

const anotherPlayers = players.map((player) => {
  let roundPPG = Math.floor(player.PPG);
  return { ...player, PPG: roundPPG };
});

// const arrF1 = () => {}; // {} = function
// const arrF2 = (a) => a * 2;
// const arrF3 = () => ({}); // {} = object

/* 3.
 const products = [
   {name:'Iphone',price:200},
   {name:'Motorola',price:70},
   {name:'Samsung',price:150},
   {name:'Sony',price:98},
   {name:'Windows pone',price:10}
  ];

print following:

Name: Iphone Price. - Price: 200$
Name: Motorola Price. - Price: 70$
Name: Samsung Price. - Price: 150$
Name: Sony Price. - Price: 98$
Name: Windows pone Price. - Price: 10$

*/

const products = [
  { name: "Iphone", price: 200 },
  { name: "Motorola", price: 70 },
  { name: "Samsung", price: 150 },
  { name: "Sony", price: 98 },
  { name: "Windows pone", price: 10 },
];

for (const eachObj of products) {
  let getName = eachObj.name;
  let getPrice = eachObj.price;
  // console.log(`Name: ${getName} Price. - Price: ${getPrice}`);
}

/* 4.
 We have an array of paintings, we need to loop the array and create a new array with messages like:
 “The Mona lisa is 200 x 200”
 const paintings = [
   {name:'The Mona lisa',width:200,height:200},
   {name:'The scream',width:400,height:600},
   {name:'The last supper',width:600,height:700}
  ]
 */

const paintings = [
  { name: "Mona lisa", width: 200, height: 200 },
  { name: "The scream", width: 400, height: 600 },
  { name: "The last supper", width: 600, height: 700 },
];

for (const eachObj of paintings) {
  let getName = eachObj.name;
  let getWidth = eachObj.width;
  let getHeight = eachObj.height;

  if (getWidth === getHeight) {
    let result = `${getName} is ${getWidth} x ${getHeight}`;
    // console.log(result);
  }
}

/* 5.
  We have a list of cars with a brand and a price, and need to create a new array, convert the price to a different currency, and return a string like
  “Ford is 40000 rupies”.
  price = 1 USD ->  83,36 Rupies
  const cars = [
   {name:'Ford',price:200},
   {name:'Nissan',price:400},
   {name:'Nissan',price:600}
  ]
 */

const cars = [
  { name: "Ford", price: 200 },
  { name: "Nissan", price: 400 },
  { name: "Nissan", price: 600 },
];

let convertedPrice = 0;
let rateCurrency = 83.36; // 1 usd = 83.36 rup
for (const eachObj of cars) {
  let getPrice = eachObj.price;
  convertedPrice = getPrice * rateCurrency;
  if (eachObj.name === "Ford") {
    // console.log(`${eachObj.name} is ${convertedPrice} rupies`);
  }
}

/* 6.
We have a list of channels and we want to create a new array only with the premium channels.
const channels = [
   {name:'HBO',premium:true},
   {name:'LIFE',premium:false},
   {name:'Max',premium:true},
   {name:'Cooking channel',premium:false},
   {name:'WOBI',premium:false}
];
*/

const channels = [
  { name: "HBO", premium: true },
  { name: "LIFE", premium: false },
  { name: "Max", premium: true },
  { name: "Cooking channel", premium: false },
  { name: "WOBI", premium: false },
];

const newArr = [];

for (const eachObj of channels) {
  if (eachObj.premium === true) {
    newArr.push(eachObj);
  }
}

// console.log(newArr);

/* 7.
  We need to calculate how many Km or Miles the user traveled.
  const trips = [
   {to:'Brazil',distance:1000},
   {to:'Chine',distance: 2500},
   {to:'India',distance: 3000}
  ]
*/

/* 8.
We have an object with computers. And what we want to know, HOW many computer we have with MAC and how many with WINDOWS.
const computers = [
   {type:'Laptop',price:124, os:'Windows'},
   {type:'Desk',price:124, os:'Mac'},
   {type:'Desk',price:124, os:'Windows'},
   {type:'Laptop',price:124, os:'Mac'},
   {type:'Laptop',price:124, os:'Windows'},
];  
*/

const computers = [
  { type: "Laptop", price: 124, os: "Windows" },
  { type: "Desk", price: 124, os: "Mac" },
  { type: "Desk", price: 124, os: "Windows" },
  { type: "Laptop", price: 124, os: "Mac" },
  { type: "Laptop", price: 124, os: "Windows" },
];

const objCount = {};

computers.forEach((element, index) => {
  if (element.os) {
    objCount[element.type] = 1;
  }
});

console.log(objCount);

/* 9. Remove Even Integers from an array
Implement a function removeEven(arr), which takes an array arr in its input and removes all the even elements from a given array. Input: An array with only odd integers Output: An array with only odd integers
Example:  
Input: [1,2,4,5,10,6,3]
Output: [1,5,3]
*/

// function removeEven(arr) {
//   const resultArr = [];
//   for (const value of arr) {
//     if (value % 2 !== 0) {
//       resultArr.push(value);
//     }
//   }
//   return resultArr;
// }

// const arr = [1, 2, 4, 5, 10, 6, 3];
// console.log(removeEven(arr));

/* 10. Uppercase
Write a function capitalize(words) that will take an array of words and return an array of those same words with the first letter of each word capitalized. Example:
['Hello', 'there!', 'How', 'are', 'you', 'doing?'] 
=> 
['Hello', 'There!', 'How', 'Are', 'You', 'Doing?']  
*/

// function capitalize(words) {
//   const result = [];
//   words.forEach((element) => {
//     console.log(element);
//     const firstLetter = element.charAt(0).toUpperCase();
//     const capitalizedWord = firstLetter + element.slice(1);
//     result.push(capitalizedWord);
//   });
//   return result;
// }

// const inputArr = ["Hello", "there!", "How", "are", "you", "doing?"];
// console.log(capitalize(inputArr));

/* 11. EvenOdd
Write a function evenOdd(numbers) that will take in an array of integers. It should return an array telling whether each item in the original array is even or odd.
[1, 2, 3, 4, 5]
=>
['odd', 'even', 'odd', 'even', 'odd']  
*/

function evenOdd(numbers) {
  const words = {
    even: "even",
    odd: "odd",
  };
  const resultArr = [];

  for (const number of numbers) {
    if (number % 2 === 0) {
      resultArr.push(words.even);
    } else {
      resultArr.push(words.odd);
    }
  }

  return resultArr;
}

// const arr = [1, 2, 3, 4, 6];
// console.log(evenOdd(arr));

/* 12.
Names of Old Relatives
Write a function that takes an array of objects of the following format:
{
    familyMember: 'Uncle',
    age: 52,
    location: 'California, USA'
}
Return an array of the familyMember properties, including only those family members that are above age 40.
[
    {
        familyMember: 'Uncle',
        age: 52,
        location: 'San Diego, CA'
    }, {
        familyMember: 'Grandpa',
        age: 84,
        location: 'San Francisco, CA'
    }, {
        familyMember: 'Sister',
        age: 19,
        location: 'New York, NY'
    }
]
=>
['Uncle', 'Grandpa']  
*/

const oldRelatives = [
  {
    familyMember: "Uncle",
    age: 52,
    location: "San Diego, CA",
  },
  {
    familyMember: "Grandpa",
    age: 84,
    location: "San Francisco, CA",
  },
  {
    familyMember: "Sister",
    age: 19,
    location: "New York, NY",
  },
];

const familyMemArr = (arrObj) => {
  const result = [];
  for (const obj of arrObj) {
    if (obj.age > 40) {
      result.push(obj.familyMember);
    }
  }
  console.log(result);
  return result;
};

// familyMemArr(oldRelatives);

/* 13. Array To Object
Write a function toObject(strings) that takes in an array of strings. Return an object that has each of those strings as properties, with a value of true.
toObj(['a', 'b', 'c', 'd'])
=>
{
   a:true, 
   b:true, 
   c:true, 
   d:true
}  
*/

// const toObj = (strings) => {
//   const valueProperties = true;
//   const result = {};
//   for (const value of strings) {
//     result[value] = valueProperties;
//   }
//   console.log(result);
//   return result;
// };

// toObj(['a', 'b', 'c', 'd'])

/* 14. Subset
Write a function isSubset(arr1, arr2) that takes in two arrays and returns true if the second array contains all items that are present in the first array. Otherwise return false.
Input arrays will NOT contain arrays, objects, or functions.
isSubset(
    ['abc', 17, 'def'],
    ['def', 'abc', null, 17, 24]
); 
=> true  
*/

const isSubset = (arr1, arr2) => {
  const isContain = true;
  for (const value of arr1) {
    if (!arr2.includes(value)) {
      isContain = false;
      break;
    }
  }
  return isContain;
};

isSubset(["abc", 17, "def"], ["def", "abc", null, 17, 24]);

/* 15. Find the minimum value of array
Implement a function findMinimum(arr) that finds the smallest number in the given array.
arr = [9,2,3,6]
=> 2  
*/

const arr = [9, 2, 3, 6];

// const findMinimum = (arr) => {
//   const smallestNum = Math.min(...arr);
//   console.log(smallestNum);
//   return smallestNum;
// };

const findMinimum = (arr) => {
  let smallestNum = arr[0];
  arr.forEach((value, index) => {
    arr[index] < smallestNum ? (smallestNum = arr[index]) : smallestNum;
  });
  console.log(smallestNum);
  return smallestNum;
};

findMinimum(arr);

/* 16. Rearrange Positive & Negative Values
Implement a function, reArrange(arr), which sorts the elements so that all the negative elements appear on the left, and all positive elements appear at the right. we consider zero to be a positive​ integer for this challenge!
[10,-1,20,4,5,-9,-6]
=>
[-1,-9,-6,10,20,4,5]
Test case:
[-1,5,-4,-3] => -1,-3,-4,5	
[300,-1,3,0] => -1,300,3,0	
[0,0,0,-2] => -2,0,0,0  
*/

/*

https://leetcode.com/problems/two-sum/

https://leetcode.com/problems/fizz-buzz/

https://leetcode.com/problems/contains-duplicate/

https://leetcode.com/problems/missing-number/

https://leetcode.com/problems/move-zeroes

https://leetcode.com/problems/reverse-string/

https://leetcode.com/problems/first-unique-character-in-a-string/

https://leetcode.com/problems/find-the-difference/

https://leetcode.com/problems/reverse-words-in-a-string-iii/

https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/

https://leetcode.com/problems/find-numbers-with-even-number-of-digits/

https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/

https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/

https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/

https://leetcode.com/problems/shuffle-the-array/

https://leetcode.com/problems/running-sum-of-1d-array/

https://leetcode.com/problems/number-of-good-pairs/

https://leetcode.com/problems/sort-array-by-increasing-frequency/

https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/

https://leetcode.com/problems/determine-if-string-halves-are-alike/

https://leetcode.com/problems/sign-of-the-product-of-an-array/

*/

// https://leetcode.com/problems/two-sum/

// obj

// var twoSum = function (nums, target) {
//   const obj = {};
//   const result = [];

//   for (let i = 0; i < nums.length; i++) {
//     obj[nums[i]] = i;
//   }

//   for (let i = 0; i < nums.length; i++) {
//     const findValue = target - nums[i];
//     if (obj[findValue] !== undefined && obj[findValue] !== i) {
//       result.push(i, obj[findValue]);
//       break;
//     }
//   }

//   return result;
// };

// nums = [3, 2, 4];
// target = 6;
// const solution = twoSum(nums, target);

/**
 * target = 6;
 * findValue = 6 - 3 = 3 
 * 
 {
  key: value , target = 6
  3: 0
  2: 1
  4: 2
 }
 **/

var twoSum = function (nums, target) {
  const obj = {};
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    // i = 0 -> value = 3
    // 7 - 3 = 4
    const findValue = target - nums[i];
    //
    // {4: 0, }
    if (obj[nums[i]] === undefined) {
      obj[findValue] = i;
    } else {
      result.push(obj[nums[i]], i);
      break;
    }
  }

  return result;
};

nums = [3, 2, 4];
target = 7;
const solution = twoSum(nums, target);
console.log(solution);

/*
[2,7,11,15], target = 9

i = 0 -> value = 2

findValue = target - nums[i] = 9 - 2 = 7

if(obj[nums[i]] !== undefined) {
  obj[findValue] = i;
} else {
  result.push(obj[findValue], i)
  break;
}

{
  7: 0,
}

i++

i = 1 -> value = 7



*/


const reversedStr = (str) => {
  let reversedStr = "";
  for (let i = 0; i <= str.length; i++) {
    reversedStr += str[i];
  }
  return reversedStr;
};

const str = "abcdefg";
console.log(reversedStr(str));
