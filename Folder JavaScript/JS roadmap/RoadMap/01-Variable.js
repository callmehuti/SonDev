// # Variable, hoisting, variable name rules, variable scopes

// 1. Biến, so sánh var, let, constant, tính chất hoisting
// var a = 1;
// let b = 1;
// const c = 1;

// var let thay đổi đc gt
// const thì k

// name = 2;
// var name;
// console.log(name);

// name1 = 2;
// let name1;
// console.log(name);

// name2 = 2;
// const name2;
// console.log(name2);

 b = 2;

 var b;

 console.log(b);

// -------------------------

// 2. Quy tắc đặt tên: 
//  + Phải bắt đầu bằng chữ cái, gạch dưới '_' hoặc ký tự đô la '$';
//  + Không chưa space
//  + Sử dụng kiểu camelCase(lạc đà)
//  + Các biến nên được đặt tên theo mô tả cho biết nội dung và cách sử dụng của biến đó, VD price, costPrice

// -------------------------

// 4. Phạm vi hoạt động của biến(variable scopes)
//  - Toàn cục(global scope): biến toàn cục là biến được khai báo bên ngoài bất cứ một function nào 
//              hoặc một biến được khai báo trong một function nhưng không sử dụng từ khóa var, let, const thì đó là một biến toàn cục
  // VD
    // var a = 1;
    // const foo = () => {
    //   b = 2;
    // }

    // foo();
    // console.log(a, 'global a');
    // console.log(b, 'global b');

//  - Biến cục bộ(Block scope): biến cục bộ là biến chỉ có giả trị trong dấu ngoặc nhọn như trong 1 hàm, 1 vòng lặp
  // VD
    //  const foo = () => {
    //    var a = 2;
    //    return a;
    //  }
    //  const result = foo();
    //  console.log(result, 'block scope');
    //  console.log(a, 'block scope');

// -------------------------

//5. Toán tử so sánh == vs ===