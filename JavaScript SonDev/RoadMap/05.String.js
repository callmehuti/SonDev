// Các phương thức xử lí chuỗi

// 01. length: được sử dụng để trả về độ dài của chuỗi.
  const str = "Hello, World!";
  const length = str.length; // 13

// 02. concat(): được sử dụng để nối chuỗi với các chuỗi khác hoặc giá trị khác
  const str1 = "Hello";
  const str2 = "World";
  const result = str1.concat(", ", str2); // "Hello, World"

// 03. charAt(index): trả về ký tự ở vị trí chỉ định trong chuỗi.
  const str3 = "JavaScript";
  const character = str3.charAt(3); // "a"

// 04. substring(startIndex, endIndex): trích xuất một phần của chuỗi dựa trên chỉ số bắt đầu và kết thúc. 
// Ký tự tại sẽ không bao gồm endIndex.
  const str4 = "Hello, World!";
  const substring = str4.substring(0, 5); // "Hello"

// 05. split(separator): được sử dụng để tách chuỗi thành một mảng các chuỗi con dựa trên separator.
  const str5 = "apple,banana,kiwi";
  const fruits = str.split(','); // ["apple", "banana", "cherry"]
  const str6 = "apple";
  const fruits1 = str6.split(''); // ['a','p','p','l','e']

// 06. indexOf: trả về chỉ số của lần xuất hiện đầu tiên của một chuỗi con trong chuỗi, hoặc -1 nếu không tìm thấy.
  const str7 = "Hello, World!";
  const index = str7.indexOf("World"); // 7

// 07. indexOf: trả về chỉ số của lần xuất hiện đầu tiên của một chuỗi con trong chuỗi, hoặc -1 nếu không tìm thấy.
  const str8 = "Hello, World!";
  const index1 = str7.indexOf("o"); // 8

// 08. replace(searchValue, replaceValue): thay thế replaceValue vào searchValue 
  const str9 = "Hello, world!";
  const newStr = str9.replace("world", "there"); // Trả về "Hello, there!"

// 09. toUpperCase() vs toLowerCase(), chuyển chuỗi thành uppercase hoặc lowercase
// 10. trim(): loại bỏ khoảng trắng ở đầu vào cuối chuỗi;


