// 01. Khai báo đối tượng: const obj = {} || const obj = new Object();
const person = {
  name: "John",
  age: 30,
  job: "Developer"
};
console.log(person);

const person1 = new Object({
  name: "John",
  age: 30,
  job: "Developer"
});
console.log(person1);

// 02. Thuộc tính đối tượng: các thuộc tính(properties) được định nghĩa bằng các cặp key: value
// Kiểu giá trị trong thuộc tính có thể là number, string, array, object, undefined, null, function
// Truy cập thuộc tính bằng dấu chấm hoặc dấu ngoặc vuông, nếu thuộc tính không tồn tại trong object sẽ trả về undefined
console.log(person.name); // John
console.log(person["age"]); // 30
console.log(person["age1"]); // undefined

// 03. Thêm, xóa thuộc tính
// Thêm
person.country = "USA"; 
// hoặc
person['address'] = 'VN';
// Xóa
delete person.address;

// 04. Duyệt object sử dụng for...in
for (const key in person) {
  console.log(key, person[key]);
}

// 05. Hàm trong đối tượng
const person = {
  name: "John",
  age: 30,
  job: "Developer",
  getJob: function () {
    console.log(`My job is ${this.job}`);
  }
};
function info() {
  console.log("Hello, my name is " + this.name);
};
person.info = info;
person.info();
person.getJob();

// 06: Kế thừa một object và Prototype

// Sử dụng Prototype để Chia Sẻ Phương Thức
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.getAge = function () { // Thêm một phương thức
    console.log("Age: " + this.age);
  }
}

// hoặc thêm một phương thức vào prototype của Person
Person.prototype.sayHello = function() {
  console.log("Hello, my name is " + this.name);
}

// Tạo một đối tượng person từ constructor Person
const person3 = new Person("John", 30);
const person4 = new Person("Alice", 25);

// Cả 2 đối tượng trên cùng chia sẽ phương thức sayHello và getAge từ Person

person3.sayHello(); // "Hello, my name is John"
person3.getAge(); // 30
person4.sayHello(); // "Hello, my name is Alice"

// Kế thừa dùng Prototype

function Animal(name, energy) {
  this.name = name;
  this.energy = energy;
  this.sound = function(sound) {
    if (this.energy < 10) {
      console.log(this.name + 'cần ăn!!!');
      return;
    }
    this.energy--;
    console.log(this.name + 'kêu' + sound);
  }
}

Animal.prototype.eat = function (energy) {
  this.energy += energy;
}

Animal.prototype.activity = function (activity) {
  if (this.energy < 10) {
    console.log(this.name + 'cần ăn!!!');
    return;
  }
  this.energy--;
  console.log(this.name + activity);
}

function Cat(name, energy) {
  Animal.call(this, name, energy); 
  //this: tham chiếu đến đối tượng hiện tại mà bạn đang tạo bằng constructor của lớp con
  // ở đây this có nghĩa là Cat
  // Bằng cách gọi Animal.call(this, name, energy),
  // là đang gọi constructor của lớp cha (Animal) 
  // và truyền giá trị this của đối tượng lớp con (Cat) cùng với 
  // tham số name và energy vào constructor của lớp cha.
  //  Điều này giúp thiết lập các thuộc tính của lớp cha trong đối tượng lớp con.
}

function Bird(name, energy, fly) {
  Animal.call(this, name, energy); 
  this.fly = fly;
}

// Kế thừa từ prototype của Animal
Cat.prototype = Object.create(Animal.prototype);
Bird.prototype = Object.create(Animal.prototype);

Bird.prototype.canFly = function() {
  if (this.fly) {
    console.log(this.name + "có thể bay");
  } else {
    console.log(this.name + "không thể bay");
  }
}

const maineCoon = new Cat("Mây", 12);
const chicken = new Bird("CK", 12, false);

maineCoon.sound('gâu');
maineCoon.activity('chạy');
console.log(maineCoon.energy);
maineCoon.sound('meo');
maineCoon.activity('chạy');
chicken.sound('123');
chicken.canFly();


// 07. ES6 Object.keys(obj), Object.values(obj) , Object.entries(obj)     
// Object.keys: láy ra keys của object dưới dạng mảng
// Object.values: láy ra values của object dưới dạng mảng
// Object.entries: chuyển object thành array với mỗi properties là 1 mảng

const person = {
name: "John",
age: 30,
job: "Developer",
getJob: function () {
  console.log(`My job is ${this.job}`);
}
};
console.log(Object.keys(person)); //[ 'name', 'age, 'job', 'getJob' ]
console.log(Object.values(person)); //[ 'John', 30, 'Developer', [Function: getJob] ]
console.log(Object.entries(person)); 
  // [
  //   [ 'name', 'John' ],
  //   [ 'age', 30 ],
  //   [ 'job', 'Developer' ],
  //   [ 'getJob', [Function: getJob] ]
  // ]


  function counter(s) {
    const counter = {};
    for (let i = 0; i < s.length; i++) {
      const char = s[i];
      if (counter[char]) {
        counter[char]++;
      } else {
        counter[char] = 1;
      }
    }
    return counter;
  }
  
  function sameFrequency(num1, num2) {
    const str1 = num1.toString();
    const str2 = num2.toString();
  
    if (str1.length !== str2.length) return false;
  
    const counter1 = counter(str1);
    const counter2 = counter(str2);
  
    for (let key in counter1) {
      if (counter1[key] !== counter2[key]) return false;
    }
    return true;
  }
  
  console.log(sameFrequency(182, 281)); // true
  console.log(sameFrequency(34, 14)); // false
  console.log(sameFrequency(3589578, 5879385)); // true
  console.log(sameFrequency(22, 222)); // false