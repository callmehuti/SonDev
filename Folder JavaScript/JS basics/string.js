//Dễ
// 01. Viết một hàm nhận hai chuỗi làm đầu vào và trả về chuỗi kết hợp của chúng.
// Input: "Hello", "World"
// Output: "HelloWorld"
// ------------------------

// 02. Viết một hàm nhận một chuỗi làm đầu vào và trả về độ dài của chuỗi.
// Input: "JavaScript"
// Output: 10
// ------------------------

// 03. Viết một hàm nhận một chuỗi làm đầu vào và trả về chuỗi đó ở dạng chữ hoa.
// Input: "Hello"
// Output: "HELLO"
// ------------------------

// 04. Tách chuỗi thành mảng các từ.
// Input: "Hello, world!"
// Output: ['Hello', 'world']
// ------------------------

// Bình thường

// 04. Viết một hàm nhận một chuỗi làm đầu vào và trả về chuỗi đảo ngược của nó.
// Input: "Hello"
// Output: "olleH"
// ------------------------

// 05. Viết một hàm nhận một chuỗi làm đầu vào và trả về chuỗi sau khi loại bỏ các ký tự trùng lặp.

const inputString = "mississippi";
const convertToArr = inputString.split("");

const obj = {};

for (let value of convertToArr) {
  if (obj[value] === undefined) {
    obj[value] = 1;
  }
}

const emptyArr = [];
for (let key in obj) {
  emptyArr.push(key);
}

// console.log(emptyArr.join(''));

// misp
// Input: "mississippi"
// Output: "misp"
// ------------------------

// 06. Đếm số lần xuất hiện của một ký tự trong chuỗi
// Input: "Hello, world!" và l
const inputString6 = "Hello, world!";
const convertToArr6 = inputString6.split("");
const obj6 = {};
// {l: 2}
// for (let value of convertToArr6) {
//   console.log(value);
//   // l
//   if (value === "l") {
//     if (obj6[value] === undefined) {
//       obj6[value] = 1;
//       continue;
//     }
//     obj6[value] += 1;
//   }
// }

for (let value of convertToArr6) {
  if (obj6[value] === undefined) {
    obj6[value] = 1;
    continue;
  }
  obj6[value] += 1;
}

console.log(obj6.l);

// Output: "3"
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
// Output: 3
// Explanation: "vdf" là chuỗi dài nhất không chưa ký tự trùng lặp => độ dài 3.
// Gợi ý, sử dụng object để lưu số lần xuất hiện của ký tự,
// tạo một biến lưu vị trí bắt đầu, khi phát hiện có ký tự trùng thì cập nhật lại vị trí bắt đầu sau ký tự trùng đó
// một biến để tính độ dài khí duyệt mảng
// -------------------------

// 08. Chuỗi là chuỗi đối xứng nếu sau khi chuyển đổi về chữ cái thường và xóa bỏ những thứ k phải là
// chữ cái, nếu đối xứng từ phải qua trái.
// Gợi ý: xóa dấu cách, space, ký tự đặc biệt, sau đó tách chuỗi ra làm 2 lúc đó ta đc 2 chuỗi
// Chuỗi 2 chúng ta sẽ đảo ngược vị trí của chúng và nếu sau khi đảo ngược === chuỗi 1 thì là đối xứng

// Input: s = "A man, a plan, a canal: Panama"
// Output: true
// Explanation: "amanaplanacanalpanama" là chuỗi đối xứng.

// Input: s = "race a car"
// Output: false
// Explanation: "raceacar" không àchuỗi đối xứng.

// Input: s = " "
// Output: true
// Explanation: chuỗi rỗng là chuỗi đói xứng.

// Input: s = "race e car"
// Output: false
// Explanation: "raceecar" là chuỗi đói xứng.
// ------------------------

// 09. Cho 2 chuỗi s và t, trả về true nếu t là đảo chữ của s, false nếu ngược lại.
// Đảo chữ là một từ hoặc cụm từ được hình thành bằng cách sắp xếp lại các chữ cái của một từ
// hoặc cụm từ khác, thường sử dụng tất cả các chữ cái gốc đúng một lần. Có nghĩa là cùng số lượng chữ
// VD son => nos, sno là đảo chữ nhưng son => mos thì k là đảo chũ

// Gợi ý: lưu số lượng chữ cái của 2 string vào 2 object sau đó combine 2 object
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

// 10. Chữ số la mã bao gồm 7 ký tự: I, V, X, L, C, D và M.

// Ký tự       Giá trị
// I             1
// V             5
// X             10
// L             50
// C             100
// D             500
// M             1000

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
