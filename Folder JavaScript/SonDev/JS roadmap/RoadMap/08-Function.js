//  01. Định nghĩa regular function:
//  Định nghĩa function bằng cách sử dụng từ khóa function
    function myFunction() {
      // Code thực thi
    }

//  02. Tham số và đối số:
    // Tham số(parameters) là các biến được sử dụng bên trong function 
    function myFunction() {
      const [a] = arguments;
      console.log(typeof arguments);
      console.log(`Hello, ${a}!`);
    }
    myFunction('example') // đối số arguments khi gọi function

//  03. Function là một loại biến
//  JavaScript xem function như là một loại biến. 
//  Nên có thể gán function cho biến, truyền function như đối số cho function khác(callback),
//  và trả về function từ function khác.

  const myFunction = function() {
    console.log('This is a function assigned to a variable.');
  };

  function higherOrderFunction(callback) { // hàm trở thành tham số truyền vào của 1 hàm khác gọi là callback function
    console.log('About to call the callback function...');
    callback();
  }

  higherOrderFunction(myFunction);

// 04. Hàm nặc danh (anonymous function)
// Là hàm không có tên, sinh ra vào thời điểm chạy của chương trình
  const multiply = function(a, b) {
    return a * b;
  };

// 05. Arrow function
// Arrow function sử dụng dấu => để khai báo
  const arrFunc = () => {}

// 06. Function cũng là 1 object
  // Trong JavaScript, function cũng là một loại đối tượng, 
  // có thể gắn thêm thuộc tính và phương thức cho chúng
  function greet(name) {
    console.log(`Hello, ${name}!`);
  }
  // Gắn thêm một thuộc tính "language" cho function greet
  greet.language = 'English';

  // Gắn thêm một phương thức "sayHelloInLanguage" cho function greet
  greet.sayHelloInLanguage = function(name) {
    if (this.language === 'English') {
        console.log(`Hello, ${name}!`);
    } else if (this.language === 'Spanish') {
        console.log(`Hola, ${name}!`);
    }
  };

  // Sử dụng function greet và các thuộc tính, phương thức gắn thêm
  greet('John'); // In ra: Hello, John!
  console.log(greet.language); // In ra: English
  greet.sayHelloInLanguage('Maria'); // In ra: Hello, Maria!
  greet.language = 'Spanish'; // Thay đổi ngôn ngữ
  greet.sayHelloInLanguage('Carlos'); // In ra: Hola, Carlos!
// ----------------------

// 06. Có tính closure
  // Closures là một tính năng cho phép function trong JavaScript ghi nhớ và truy cập biến từ phạm vi 
  // bên ngoài của nó.
  function outerFunction(outerValue) {
    // Function này là một hàm con, và nó là một phần của outerFunction.
    function innerFunction(innerValue) {
        // innerFunction có thể truy cập outerValue bên ngoài của nó,
        // tạo một closure cho outerValue.
        console.log(`outerValue: ${outerValue}, innerValue: ${innerValue}`);
    }
    // Trả về innerFunction, một hàm con, cùng với closure của outerValue.
    return innerFunction;
  }

  // Tạo một closure bằng cách gọi outerFunction với giá trị 'closure'.
  const closureExample = outerFunction('closure'); // outerValue

  // Gọi closureExample với giá trị 'example'.
  closureExample('example'); // innerValue

// 07. Có cơ chế hoisting: 
// Hoisting là 1 cơ chế của js cho phép các biến, các hàm dù được tạo ở đâu thì đều được đưa lên đầu phạm vi hoạt động của chúng khi code được thực thi.
  foo();
  function foo() {
    console.log('foo')
  }

// 08. So sánh regular function vs arrow function
//  - Cách khai báo
//  - Arrow function không tự đinh nghĩa this của riêng nó vì vậy không thích hợp làm method cho 1 đối tượng
      const obj = {
        name: '123',
        reguFunc: function() {
          console.log(this.name);
        },
        arrFunc: () => {
          console.log(this.name);
        }
      }
      obj.reguFunc();
      obj.arrFunc();
    
//  - AF không có thuộc tính prototype.
      const arrF = () => {}
      console.log(arrF.prototype);

      function rgF() {};
      console.log(rgF.prototype);

//  - AF không tự dịnh nghĩa arguments của chính nó. thay vào đó chúng ta sử dụng rest parameters
      const arrF1 = (...args) => {
        console.log(arguments[0], 'arrF1'); // {}
        console.log(args[0], 'rest'); // 1
      }
      arrF1(1);

      function rgF1() {
        console.log(arguments[0], 'rgF1');
      };
      rgF1(1) // 1

//  - AF không thể sử dụng để tạo các hàm constructor, 
//    Hàm constructor trong JavaScript thường được sử dụng để tạo các đối tượng mới bằng cách sử dụng từ khóa new, 
//    và chúng có một thuộc tính đặc biệt là this để tham chiếu đến đối tượng mới được tạo.

      const Person = (name, age) => {
        this.name = name; // Lỗi: "this" is not allowed here
        this.age = age;
      };

      const john = new Person('John', 30); // Gây lỗi

      //Regular function
      function Person3(name, age) {
        this.name = name;
        this.age = age;
      }
      const john1 = new Person3('John', 30);

//  - AR không có thuộc tính hoisting
      hoistingArr(); //Cannot access 'hoistingArr' before initialization
      const hoistingArr = () => {}

      // RF
      foo(); // vẫn in ra đc foo như thường
      function foo() {
        console.log('foo')
      }