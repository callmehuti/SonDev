// Dễ
// 1. Copy Obj
  // Input { name: "John",  address: { street: "123 Main St", city: "New York" } };
  // Output { name: "John",  address: { street: "123 Main St", city: "New York" } };

const person = {
  name: "John",
  address: {
    street: "123 Main St",
    city: "New York"
  },
  sayHello: function() {
    console.log("Hello there!");
  }
}

if (person.work === undefined) {
  person.work = "Developer";
}

person.sayHello();
console.log(person.sayHello);
// -------------------------------------

// 2. Return an array containing the keys of an object.
  // Input: { make: "Toyota", model: "Camry", year: 2022 };
  // Output: ["make", "model", "year"]
// -------------------------------------

// Bình thường
// 3. Create a function that takes an object and returns a new object with the keys and values swapped.
  // Input: { a: 1, b: 2, c: 3 }
  // Output: { 1: "a", 2: "b", 3: "c" }
// -------------------------------------

//Khó
// 4. Create a function that compares two objects to check if they have the same key-value pairs.
  // Input: { a: 1, b: 2 }, { b: 2, a: 1 }
  // Output: true
  // Input { a: 1, b: 2 }, { c: 3, a: 1, b: 2 }
  // Output: false
  // Input { a: 1, b: 2, c: 3 }, { a: 1, b: 2, c: 4 }
  // Output: false
// -------------------------------------

// 5. Create a function that merges two objects into a single object.
  // Input: { a: 1, b: 2 }, { b: 3, c: 4 }
  // Output: { a: 1, b: 3, c: 4 }
// -------------------------------------

// 6. Create a function that merges two objects into a single object.
  // Input: [
    //   { id: 1, name: "Alice" },
    //   { id: 2, name: "Bob" },
    //   { id: 3, name: "Charlie" }
    // ];
  // Output: {
          //   1: { id: 1, name: "Alice" },
          //   2: { id: 2, name: "Bob" },
          //   3: { id: 3, name: "Charlie" }
          // }
// -------------------------------------
 
// 7. Create a function that groups an array of objects by a specific key into a new object.
  //Input
      // const students = [
      //   { name: "Alice", grade: "A" },
      //   { name: "Bob", grade: "B" },
      //   { name: "Charlie", grade: "A" }
      // ];
      // const groupBy = "grade";
  // Output: {
          //   A: [
          //     { name: "Alice", grade: "A" },
          //     { name: "Charlie", grade: "A" }
          //   ],
          //   B: [
          //     { name: "Bob", grade: "B" }
          //   ]
          // }
// 8. Viết một constructor function Shape chứa một thuộc tính color. 
// Sau đó, tạo hai constructor functions Circle và Rectangle kế thừa từ Shape. 
// Mỗi constructor function này nên có một phương thức getArea() để tính diện tích của hình tròn và hình chữ nhật.

// -------------------------------------
// Khó vcl
// 8. Cho 1 mảng chứa các ký tự '(', ')', '{', '}', '[' and ']'
// Một string đúng khi: Một mở ngoặc phải được đóng bởi một đóng ngoặc cùng loại
// Một mở ngoặc phải được đóng đúng vị trí
// Gợi ý, sử dụng Object và mảng
  // Input: s = "()"
  // Output: true

  // Input: s = "()[]{}"
  // Output: true

  // Input: s = "(]"
  // Output: false

  // Input: s = "(])"
  // Output: false

  // Input: s = "([{}])[]"
  // Output: true