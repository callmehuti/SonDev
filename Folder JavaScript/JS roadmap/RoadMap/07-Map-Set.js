// Là 2 loại object mới
// Tương tự object thì map là một tập hợp các cặp key/value nhưng khác với object thông thường thì có thể sử dụng 
// mọi kiểu dữ liệu làm key, ở object thông thường thì key sẽ thay đổi thành chuỗi

  const objAsKey = { foo: 'bar' }
  const obj = {
    [objAsKey]: 'What will happen?',
    1: 'số 1'
  }
  console.log(obj); // { '1': 'số 1', '[object Object]': 'What will happen?' }

  // Thay vào đó sd map
  
  // Khởi tạo
  const map = new Map();
  const objAsKey1 = { foo: 'bar' }

  // Sử dụng set để thêm giá trị
  map.set(objAsKey1, 'What will happen?');
  map.set(1, 'số 1');
  console.log(map); // Map(2) { { foo: 'bar' } => 'What will happen?', 1 => 'số 1' }

  // Map không cho phép trùng lặp key value 
  map.set(1, 'number 1');
  console.log(map); // Map(2) { { foo: 'bar' } => 'What will happen?', 1 => 'number 1' } // đã bị ghi đè

  //Lấy giá trị
  const value = map.get(1);
  console.log("value: ", value);

  // Xóa giá trị
  map.delete(objAsKey1)
  console.log(map); // Map(1) { 1 => 'number 1' }

  // Kiểm tra tồn tại
  const existNumber = map.has(1);
  const existObj = map.has(objAsKey1);
  console.log(existNumber);
  console.log(existObj);

  // Lấy kích thước size: Một lợi ích đặc biệt mà Map có trên object là có thể tìm thấy size của Map bất cứ lúc nào, 
  // giống như với Array. có thể lấy số lượng phần tử trong Map với size(). 
  // Điều này bao gồm ít bước hơn là chuyển một object thành array và tìm độ dài.
  const objAsKey2 = { foo: 'bar' }
  const lengthObj = Object.entries(objAsKey2).length;
  console.log("lengthObj: ", lengthObj);
  console.log(map.size, 'size map');

// Set: là một cấu trúc dữ liệu giữ danh sách các giá trị không trùng lặp.
// Các giá trị trong một Set phải là duy nhất, và nó hỗ trợ nhiều phương thức để thêm, 
// xóa và truy cập các giá trị trong tập hợp.

// Khởi tạo
  const colors = new Set();

// Thêm giá trị
  colors.add("red");
  colors.add("blue");
  colors.add("green");
  colors.add("red"); // Giá trị trùng lặp, nhưng chỉ lưu một lần
  console.log(colors); // Set(3) { 'red', 'blue', 'green' }

// Kiểm tra sự tồn tại
  console.log(colors.has("red")); // true
  console.log(colors.has("yellow")); // false

// Xóa giá trị
  colors.delete("red");
  console.log(colors); // Set(2) { 'blue', 'green' }

// Lấy kích thước
  console.log(colors.size); // 2

// Duyệt qua các giá trị
  colors.forEach(color => {
    console.log(color);
  });
// Chuyển đổi Set thành mảng
const colorsArray = Array.from(colors);
console.log(colorsArray);
