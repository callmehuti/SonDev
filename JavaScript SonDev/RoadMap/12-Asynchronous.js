// BDB: Là quá trình mà các câu lệnh có thể chạy cùng một lúc mà không phải chờ câu 
// lệnh trước đó

// Ưu điểm: tối ưu được thời gian chạy của các câu lệnh

// Nhược điểm: vì các câu lệnh này chạy cùng 1 lúc và kq trả về không theo tuần tự nên sẽ khó
// trong việc kiểm soát và debug

// Cách xử lí bdb

// 01. Callback function
  // trong js thì function là 1 object vì vậy nó có thể nhận 1 hàm khác làm tham số truyền vào. 
  // Các hàm được truyền dưới dạng tham số và được sd sau đó được gọi là hàm callback. 
  // Được sd khi chạy chương trình có 1 câu lệnh bdb, 
  // và câu lệnh đó chưa trả về kq ngay thì chúng ta truyền vào 1 cb function để hứng kq khi
  // trong js thì function là 1 object vì vậy nó có thể nhận 1 hàm khác làm tham số truyền vào. 
  // Các hàm được truyền dưới dạng tham số và được sd sau đó được gọi là hàm callback. Được sd khi chạy chương trình 
  // có 1 câu lệnh bdb, và câu lệnh đó chưa trả về kq ngay thì chúng ta truyền vào 1 cb function để hứng kq khi bdb 
  // trả về kq bdb trả về kq
  
  const timer = 5000;
  const cbFunction = () => {
    console.log(`In ra sau ${timer}ms`);
  }
  
  setTimeout(cbFunction, timer);
  
  // Call api
  let XMLHttpRequest = require('xhr2');
  const getTodoUsingCB = (url, callback) => {
    const http = new XMLHttpRequest(); // câu lệnh bất đồng bộ, k trả về kq ngay khi ctrinh chạy
    http.open("GET", url);
    http.send();
    http.onload = (res) => callback(res, null); 
    http.onerror = (err) => callback(null, err);
  };
  // Using
  let urlBase = `https://jsonplaceholder.typicode.com/todos/1`;
  const cbResult = (res, err) => { // callback function hứng kq
    if (err) {
      console.log('error');
      return;
    }
    console.log(res.target.response);
  };

  getTodoUsingCB(urlBase, cbResult);

  // Callback hell


  //Promise
  // là một lời hứa đại diện cho 1 giá trị chưa tốn tại. giá trị đó sẽ trả vè kq trong tương lai. 
  // Promise nhận 1 callback function gồm 2 tham số resolve và reject

  let XMLHttpRequest = require('xhr2');
  urlBase = `https://jsonplaceholder.typicode.com/todos/1`;
  const getTodoUsingPromise = (url) => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", url);
      xhr.onload = () => resolve(xhr.responseText);
      xhr.onerror = () => reject(xhr.statusText);
      xhr.send();
    });
  };

  getTodoUsingPromise(urlBase).then(res => {
    console.log(res);
  }).catch(err => {
    console.log(err);
  })

// Promise hell
// getTodoUsingPromise("https://jsonplaceholder.typicode.com/todos/1")
//   .then((value) => {
//     console.log(value, "promise hell 1");
//     // cần kq của value để gọi api tiếp
//     return getTodoUsingPromise("https://jsonplaceholder.typicode.com/todos/2");
//   })
//   .then((value2) => {
//     console.log(value2, "Promise hell 2"); // kq của then trên
//     // cần kq của value2 để gọi api tiếp
//     return getTodoUsingPromise("https://jsonplaceholder.typicode.com/todos/3");
//   })
//   .then((finalResult) => {
//     // kq cuối cùng => promise hell
//     console.log(finalResult, "Promise hell 3");
//   })
//   .catch((err) => console.log(err, "err"));

// Async/await
const fetch = require('node-fetch');
const getTodoUsingAA= async (url) => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log(err);
  }
};

const getAll = async () => {
  await getTodoUsingAA('https://jsonplaceholder.typicode.com/todos/1');
  await getTodoUsingAA('https://jsonplaceholder.typicode.com/todos/2');
  await getTodoUsingAA('https://jsonplaceholder.typicode.com/todos/3');
  await getTodoUsingAA('https://jsonplaceholder.typicode.com');
}

getAll();