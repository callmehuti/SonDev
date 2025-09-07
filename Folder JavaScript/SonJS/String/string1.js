//Dễ
// 01. Viết một hàm nhận hai chuỗi làm đầu vào và trả về chuỗi kết hợp của chúng.
// Input: "Hello", "World"
// Output: "HelloWorld"

// ANSWER

// const string1 = "Hello";
// const string2 = "World";

// const result = string1+string2;
// console.log(result);

// ------------------------

// 02. Viết một hàm nhận một chuỗi làm đầu vào và trả về độ dài của chuỗi.
// Input: "JavaScript"
// Output: 10

// const string = "JavaScript";

// console.log(string.length);

// ------------------------

// 03. Viết một hàm nhận một chuỗi làm đầu vào và trả về chuỗi đó ở dạng chữ hoa.
// Input: "Hello"
// Output: "HELLO"

// const string = "Hello";

// console.log(string.toUpperCase());

// ------------------------

// 04. Tách chuỗi thành mảng các từ.
// Input: "Hello, world!"
// Output: ['Hello', 'world']

// const string = "Hello, world!";

// console.log(string.split(","));

// ------------------------

// Bình thường

// 04. Viết một hàm nhận một chuỗi làm đầu vào và trả về chuỗi đảo ngược của nó.
// Input: "Hello"
// Output: "olleH"

// const string = "Hello";

// // split -> array.reverse.join
// const reversedString = string.split("").reverse().join("");
// console.log(reversedString);

// let emptyString = "";

// for (let index = string.length - 1; index >= 0; index--) {
//   emptyString += string.charAt(index);
//   // charAt
// }

// console.log(emptyString);

// ------------------------

// 05. Viết một hàm nhận một chuỗi làm đầu vào và trả về chuỗi sau khi loại bỏ các ký tự trùng lặp.
// Input: "mississippi"
// Output: "misp"

// const string = "mississippi";
// const convertedArr = string.split("");
// const result = [];

// for (const value of convertedArr) {
//   if (!result.includes(value)) {
//     result.push(value);
//   }
// }

// console.log(result.join(""));

// const result = {};

// for (const value of string) {
//   console.log(result);
//   result[value] = value;
//   console.log(result);
// }

// const valueObj = Object.values(result).join("");

// console.log(valueObj);

// ------------------------

// 06. Đếm số lần xuất hiện của một ký tự trong chuỗi
// Input: "Hello, world!" và l
// Output: "3"

// const string = "Hello, world!";
// const obj = {};

// for (const value of string) {
//   if (obj[value] === undefined) {
//     obj[value] = 1;
//     continue;
//   }
//   obj[value]++;
// }

// const count = obj.l;

// console.log(count);

// ------------------------

//Khó vcl
// 08. Cho chuỗi s, tìm độ dài của chuỗi con dài nhất không chứa ký tự trùng lặp
// Input: s = "abcabcbb"
// Output: 3
// Explanation: "abc" là chuỗi dài nhất không chưa ký tự trùng lặp => độ dài 3.

// Input: s = "bbbbb"
// Output: 1
// Explanation: "b" là chuỗi dài nhất không chưa ký tự trùng lặp => độ dài 1.

// Input: s = "pwwkew"
// Output: "wke" là chuỗi dài nhất không chưa ký tự trùng lặp => độ dài 3

// Input: s = "dvdf"
// s = "vdfcadfcb"
// Output: 3
// Explanation: "vdf" là chuỗi dài nhất không chưa ký tự trùng lặp => độ dài 3.
// Gợi ý, sử dụng object để lưu số lần xuất hiện của ký tự,
// tạo một biến lưu vị trí bắt đầu, khi phát hiện có ký tự trùng thì cập nhật lại vị trí bắt đầu sau ký tự trùng đó
// một biến để tính độ dài khí duyệt mảng

// ANSWER

// const string = "abcabcbb";
// const obj = {};
// let startCount = 0;
// let length = 0;
// let maxLength = 0;

// string.split("").forEach((element, index) => {
//   if (obj[element] !== undefined) {
//     startCount = obj[element] + 1;
//   }
//   length = index + 1 - startCount;
//   maxLength = length > maxLength ? length : maxLength;
//   obj[element] = index;
// });

// console.log(maxLength);

// -------------------------

// 09. Chuỗi là chuỗi đối xứng nếu sau khi chuyển đổi về chữ cái thường và xóa bỏ những thứ k phải là
// chữ cái, nếu đối xứng từ phải qua trái.
// Gợi ý: xóa dấu cách, space, ký tự đặc biệt, sau đó tách chuỗi ra làm 2 lúc đó ta đc 2 chuỗi
// Chuỗi 2 chúng ta sẽ đảo ngược vị trí của chúng và nếu sau khi đảo ngược === chuỗi 1 thì là đối xứng

// Input: s = "A man, a plan, a canal: Panama"
// Output: true
// Explanation: "amanaplana/c/analpanama" là chuỗi đối xứng.
//
// Input: s = "race a car"
// Output: false
// Explanation: "raceacar" không àchuỗi đối xứng.

// Input: s = " "
// Output: true
// Explanation: chuỗi rỗng là chuỗi đói xứng.

// Input: s = "race e car"
// Output: false
// Explanation: "raceecar" là chuỗi đói xứng.

// ASNWER

// let string = "A man, a plan, a anal: Panama";
// string = string.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
// console.log(string);

// const center = Math.round(string.length / 2);

// let string1 = string.slice(0, center);
// if (string.length % 2 !== 0) {
//   string1 = string.slice(0, center - 1);
// }
// const string2 = string.slice(center, string.length);

// const reversedString = string1.split("").reverse().join("");

// console.log(reversedString === string2);

// ------------------------

// 09. Cho 2 chuỗi s và t, trả về true nếu t là đảo chữ của s, false nếu ngược lại.
// Đảo chữ là một từ hoặc cụm từ được hình thành bằng cách sắp xếp lại các chữ cái của một từ
// hoặc cụm từ khác, thường sử dụng tất cả các chữ cái gốc đúng một lần. Có nghĩa là cùng số lượng chữ
// VD son => nos, sno là đảo chữ nhưng son => mos thì k là đảo chũ

// Gợi ý: lưu số lượng chữ cái của 2 string vào 2 object sau đó compare 2 object

// Input: s = "anagram", t = "nagaram"
// Output: true

// Input: s = "rat", t = "car"
// Output: false

// Input: s = "a", t = "ab"
// Output: false

// Example 4:

// Input: s = "aa", t = "a"
// Output: false

// Example 5:

// Input: s = "ab", t = "a"
// Output: false

// s = "son", t = "nso";
// true

// ASNWER

// const s = "anagram";
// const t = "nagaram";

// function Anagram(s, t) {
//   // check length
//   if (s.length !== t.length) {
//     return false;
//   }

//   const sObj = handleObj(s);
//   const tObj = handleObj(t);

//   for (const character in sObj) {
//     if (sObj[character] !== tObj[character]) return false;
//   }

//   return true;
// }

// function handleObj(string) {
//   const obj = {};

//   for (const character of string) {
//     if (obj[character] === undefined) {
//       obj[character] = 1;
//       continue;
//     }
//     obj[character]++;
//   }

//   return obj;
// }

// const result = Anagram(s, t);

// console.log(result);

// ------------------------

// 10. Chữ số la mã bao gồm 7 ký tự: I, V, X, L, C, D và M.

// Ký tự       Giá trị
// I             1
// V             5
// X             10
// L             50
// C             100
// D             500
// M             1000

const obj = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

function convertS(string) {
  let result = 0;

  // M -> result = 1000
  // MC -> C = 1k1 
  // CM = M - C = 900
  // MCM -> 2k1 - C:100*2 = 1k9

  const arr = string.split("");

  // "MCMXCIV"
  arr.forEach((element, index) => {
    let prevValue = arr[index - 1];

    if (prevValue && obj[element] > obj[prevValue]) {
      // MCM, re = 2k1 - C:100*2 = 1k9
      // MCMXC, re = 1910 + C:100 - X:10*2 = 1990
      // MCMXCIV, re = 1991 + V:5 - I:1*2 = 1996-2 = 1994
      result += obj[element] - obj[prevValue] * 2;
    } else {
      // M, re = 1000
      // MC, re = 1k1
      // MCX, re = 1910
      // MCXI, re = 1990 + I:1 = 1991
      result += obj[element];
    }

    // if (index === 0) {
    //   result += obj[element];
    // } else {
    //   if (obj[element] > obj[prevValue]) {
    //     // M -> 1000 MC -> 1k1 -> MCM -> 2k1 - C:100*2 = 1k9
    //     console.log(result);
    //     result += obj[element] - obj[prevValue] * 2;
    //   }
    // }
  });

  return result;
}

console.log(convertS("MCMXCIV"));
//

// 2 được viết thành II, 12 được viết thành XII, đơn giản là X + II.
// số 27 được viết thành XXVII, là tự XX + V + II.

// Chữ số La Mã thường được viết từ lớn nhất đến nhỏ nhất từ trái sang phải.
// Tuy nhiên, số 4 không được viết là IIII. Thay vào đó, số 4 được viết thàn IV.
// Bởi vì số một đứng trước số năm nên chúng ta trừ nó thành bốn.
// Nguyên tắc tương tự áp dụng cho số chín, được viết là IX
// Có sáu trường hợp sử dụng phép trừ:
// I có thể được đặt trước V (5) và X (10) để tạo thành 4 và 9.
// X có thể được đặt trước L (50) và C (100) để tạo thành 40 và 90.
// C có thể được đặt trước D (500) và M (1000) để tạo thành 400 và 900.

// Cho một chuỗi chữ số la mã và convert qua một số:

// Input: s = "III"
// Output: 3
// Explanation: III = 3.

// Input: s = "LVIII"
// Output: 58
// Explanation: L = 50, V= 5, III = 3.

// Input: s = "MCMXCIV"
// Output: 1994
// Explanation: M = 1000, CM = 900, XC = 90 and IV = 4.
