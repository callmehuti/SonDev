// 01. Default parameters: et một giá trị mặc định cho tham số truyền vào của 1 hàm.
// nếu hàm đó được gọi và không truyền vào đối số thì hàm mặc định sử dụng tham số đã set mặc định
  const defaultPara = (a, b = 2) => a * b;
  console.log("defaultPara(2): ", defaultPara(2));

// 02. Rest parameter: khai báo 1 hàm với số lượng tham số không xác định
    const arrF = (...arr) => console.log(arr);
    arrF(1,2,3,4,5,6,7,7,'a');

// 03. Template literals: à một trình tạo chuỗi cung cấp nhiều tính năng như tạo chuỗi nhiều dòng, nhúng 1 biến vào chuỗi. sd cặp dấu backtick
  `Object literals`

// 04. Object literals: giúp khai báo các đối tượng từ các biến
  const alo = 1;
  const aalo = 2;
  const objLiterals = { alo, aalo };
  console.log(objLiterals); // { alo: 1, aalo: 2 }

// 05. Destructuring: là một cú pháp cho phép tách biến từ thuộc tính của đối tượng hay phần tử của 1 danh sách
  const arr = [1,2,3,4];
  const [gt1, gt2, gt3, gt4, gt5] = arr;
  console.log(gt1, gt2, gt3, gt4, gt5);

  const obj = { name: 'john', age: '20'}
  const { name, age } = obj;
  console.log(name, age);

// 06. spread operation: sd Copying an array object , nối chuỗi object
  const arr2 = [...arr, 'a'];
  const concat = [...arr, ...arr2];
  const obj2 = {...obj, job: 'dev'};
  const concatOBJ = {...obj, ...obj2};

// 07. Arrow function, Classes, module: import và export, block scope(const, let)
// 08. Object.entries(obj) => [[key, value]], Object.keys(obj) => [keys], Object.values(obj) => [value]
// 09. async/await