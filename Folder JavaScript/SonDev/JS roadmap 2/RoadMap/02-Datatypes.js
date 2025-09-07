// 01. Các loại kiểu dữ liệu trong js: 

//  + string, number, bigint, boolean, undefined, Symbol, null, array, object

// Khác nhau giữa null and undefined // phỏng vấn sẽ hỏi
let b; 
console.log(b);

//undefined: gtri k xác định, kiểu dữ liệu undefined
// null: gtri rỗng hoặc chưa tồn tại, kiểu dữ liệu object

// ------------------------------

// 02. Primitive type(Tham trị) vs Reference type(tham chiếu):
// - Primitive là gán luôn giá trị: undefined, boolean, number, string, bigint, symbol.
// - Reference là gán địa chỉ nơi lưu giá trị giá trị: object, array, function.

// ------------------------------

// 03. Mutable(có thể thay đổi được) vs Immutable(không thể thay đổi được) // pv có hỏi
// VD
// Immutable: là vẫn giữ nguyên giá trị lúc được khai báo và không bị thay đổi
// VD 1:  
  // let a = 1;
  // let b = a;
  // a = 2;
  // console.log(a);
  // console.log(b); // khi a thay đổi thì b vẫn giữ nguyên giá trị lúc khai báo
// VD 2:  
  // let arr1 = ['a', 'b', 'c'];
  // let arr2 = arr1; // arr2 = ['a', 'b', 'c'];
  // const arr3 = [...arr2]; // new address
  // arr1 = arr3; //đã trỏ qua 1 địa chỉ mới nhưng arr2 vẫn trỏ ở địa chỉ cũ 
  // arr1[0] = 1;
  // console.log(arr1, 'arr1');
  // console.log(arr2, 'arr2');
// VD 3:  
  // let str = 'Hello World';
  // str[1] = 'a'; 
  // console.log(str);

// Mutable: là vẫn không giữ nguyên giá trị lúc được khai báo và có thể bị thay đổi
  // let arr1 = ['a', 'b', 'c']; //address
  // let arr2 = arr1; //address //arr2 = ['a', 'b', 'c'];
  // arr1[0] = 1; // thay đổi giá trị // arr1 = [1, b, c];
  // console.log(arr1, 'arr1'); arr1 = [1, b, c];
  // console.log(arr2, 'arr2'); arr2 = [1, b, c];

  // ------------------------------

  // 04: Chuyển đổi kiểu dữ liệu

  // - Sang string: String(data) 
    // console.log(String(1)); // "1"
    // console.log(String(NaN)); // "NaN"
    // console.log(String(Infinity)); // "Infinity"
    // console.log(String(true)); // "true"
    // console.log(String(false)); // "false"
    // console.log(String(null)); // "null"
    // console.log(String(undefined)); // "undefined"

  // - Sang number: Number(data)
    // console.log(Number(" ")); // 0
    // console.log(Number("10")); // 10
    // console.log(Number("Hello")); // NaN: not a number
    // console.log(Number(true)); // 1
    // console.log(Number(false)); // 0
    // console.log(Number(null)); // 0
    // console.log(Number(undefined)); // NaN 

  // - Sang boolean: Boolean(data)
    // console.log(Boolean(0)); // false 
    // console.log(Boolean(1)); // true
    // console.log(Boolean(Infinity)); // true
    // console.log(Boolean("")); // false
    // console.log(Boolean("hello")); // true
    // console.log(Boolean("  ")); // true
    // console.log(Boolean(NaN)); // false
    // console.log(Boolean(undefined)); // false