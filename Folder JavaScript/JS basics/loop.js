// Các kiểu loop trong JS
// 1. for() 
for (let i = 0; i < 5; i++) {
  console.log(i);
}
// sử dụng break để thoát vòng lặp
// sử dụng continue để bỏ qua phần còn lại của vòng lặp và chuyển đến lần lặp tiếp theo.
// --------------------



// 2. while
let i = 0;
while (i < 5) { // điều kiện đúng
  console.log(i);
  i++;
}
// sử dụng break để thoát vòng lặp
// sử dụng continue để bỏ qua phần còn lại của vòng lặp và chuyển đến lần lặp tiếp theo.
// --------------------

// 3. do while: ít sử dụng
let j = 0;
do {
  console.log(j);
  i++;
} while (j < 5); // đk đúng
// sử dụng break để thoát vòng lặp
// sử dụng continue để bỏ qua phần còn lại của vòng lặp và chuyển đến lần lặp tiếp theo.
// --------------------

// 4. for...of: được sử dụng để lặp qua các phần tử của một mảng hoặc các giá trị trong một chuỗi.
const numbers = [{name: '1'}, { name: '2'}];
for (let number of numbers) {
  console.log(number.name); // giá trị phần tử của mảng
}
// sử dụng break để thoát vòng lặp
// sử dụng continue để bỏ qua phần còn lại của vòng lặp và chuyển đến lần lặp tiếp theo.
// --------------------

// 5. for...in: sử dụng để loop 1 object
const person = {
  name: "John",
  age: 30,
  job: "Developer",
};
for (const key in person) {
  console.log(key + ": " + person[key]);
}
// sử dụng break để thoát vòng lặp
// sử dụng continue để bỏ qua phần còn lại của vòng lặp và chuyển đến lần lặp tiếp theo.
// --------------------

// 6. forEach: duyẹt mảng không trả về gì
const numbers1 = [{name: '1'}, { name: '2'}];
numbers1.forEach((item, indx) => {
  numbers1[indx] = 'a'
});
// Không hỗ trợ break và continue thay vào đó sử dụng return để thoát sớm khỏi hàm callback.
// --------------------

// 7. map: duyệt mảng và trả về mảng mới với giá trị biến đổi theo ý của mình
const newArr = numbers.map(item => item + 1); // [2, 3, 4, 5, 6];
// Không thể dừng lặp sớm hoặc bỏ qua phần tử.
// --------------------

// phân biệt map vs foreach
// giống: khong break,
// khác foreach khoong trar ve gt, ma thi co


// 8. some: được sử dụng để kiểm tra xem ít nhất một phần tử trong mảng thỏa mãn điều kiện được chỉ định thông qua 
// một hàm callback. Nếu có ít nhất một phần tử thỏa mãn, nó trả về true, ngược lại trả về false
const numbersSome = [1, 3, 4, 7, 8];
const hasNumberGreaterThanFive = numbersSome.some((number) => number > 5);
console.log(hasNumberGreaterThanFive);

/*
 for...in in = index : object -> key
 for...of : array[obj, string, number] -> value, break continue
 forEach : not return anything
 map : return an array, key | property is not changing, value is altered  
 */