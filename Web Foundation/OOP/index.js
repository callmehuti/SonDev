// class Book {
//   constructor(title, author, year) {
//     this.title = title;
//     this.author = author;
//     this.year = year;
//   }
// }

// class Ebook extends Book {
//   constructor(title, author, year, fileSize) {
//     super(title, author, year);
//     this.fileSize = fileSize;
//   }

//   download() {
//     return `${this.title} - ${this.fileSize} MB`;
//   }
// }

// let myEbook = new Ebook("Dive Into Design Patter", "Alexander Shvets", 2019, 3);
// console.log(myEbook.download());

class ArrayUtils {
  constructor() {
    throw new Error("ArrayUtils cannot be instantiated.");
  }

  static average(arr) {
    if (arr.length === 0) throw new Error("Array cannot be empty.");
    const average = arr.reduce((accumulator, initValue) => {
      accumulator + initValue;
    }, 0);
    return average;
  }

  static max(arr) {
    return Math.max(...arr);
  }
}

const numbers = [200, 555, 554, 100];
// let myArr = new ArrayUtils();
// console.log(myArr.average(numbers));
console.log(ArrayUtils.average(numbers));
console.log(ArrayUtils.max(numbers));


