
// Kiểm tra có phải là mảng hay không Array.isArray(arr);
// Các phương thức xử lí mảng
// const a = [1, 2, 3];

// 01. Push: thêm phần tử vào cuối mảng => không trả về giá trị, làm thay đổi mảng ban đầu
  // a.push(4);
  // console.log(a);

// 02. Pop: lấy ra phần tử cuối mảng => trả về giá trị lấy ra, làm thay đổi mảng ban đầu
  // const b = a.pop();
  // console.log(a);
  // console.log(b);

// 03. unshift: thêm phần tử vào đầu mảng => không trả về giá trị, làm thay đổi mảng ban đầu
  // a.unshift(4);
  // console.log(a);

// 04. shift: lấy ra phần tử đầu mảng => trả về giá trị lấy ra, làm thay đổi mảng ban đầu
  // const b = a.shift(4);
  // console.log(a);
  // console.log(b);

// 05. reverse: đảo mảng => không trả về giá trị, làm thay đổi mảng ban đầu
  // a.reverse();
  // console.log(a);

// 06. concat: nối mảng => trả về mảng, không làm thay đổi mảng ban đầu
  // const b = [5, 6, 7];
  // const c = a.concat(b);
  // console.log(a);
  // console.log(c);

// 07. slice: lấy ra phần tử slide(start, end) => trả về một mảng, không làm thay đổi mảng ban đầu
  // - TH truyền start thì lấy từ vị trí truyền vào đến cuối mảng
  // const b = a.slice(1);
  // console.log(a);
  // console.log(b); 
  // - TH có start và end, phần tử lấy ra sẽ không bao gồm end
  
  // const b = a.slice(0, 2);
  // console.log(a);
  // console.log(b); 
  
  // 08. splice: xóa phần tử, thêm phần tử splice(position, deleteCount) => làm thay đổi mảng ban đầu
  // const b = a.splice(1, 2); // Xóa 2 phần tử ở vị trí 1
  // console.log(a);
  // console.log(b);
  
  // a.splice(2, 1, 'test'); // Xóa 1 phần tử ở vị trí 2 sau đó thêm test vào vị trí vừa xóa
  // console.log(a);
  
  // a.splice(2, 0, 'test'); // không xóa phần tử, thêm test vào vị trí 1
  // console.log(a);
  
  // 09. sort: sắp xếp mảng => Không trả về giả trị, làm thay đổi mảng ban đầu
  // arr.sort(); // sắp xếp từ nhỏ tới lớn
  // console.log(arr);
  // const a = [1, 2, 3];

  const arr = [1, 3, 2, 5, 4];
  
  // arr.sort((a, b) => a - b); // sắp xếp từ nhỏ tới lớn
  // console.log(arr);

  // arr.sort((a, b) => b - a); // sắp xếp từ lớn tới nhỏ
  // console.log(arr);

  // const arr1 = [
  //   { 
  //     name: 'Son1', 
  //     value: 1
  //   },
  //   { 
  //     name: 'Son3', 
  //     value: 3
  //   },
  //   { 
  //     name: 'Son2', 
  //     value: 2
  //   }
  // ];

// 10. join(type): Nối mảng thành chuỗi, không làm thay đổi mảng ban đầu
  // const joinExam = ['Hello', 'World'];
  // const newStr = joinExam.join(' '); // nối với space
  // const newStr1 = joinExam.join(', '); // nối với phẩy
  // console.log(newStr);
  // console.log(newStr1);

// sài nhiều 11. find: tìm kiếm phần tử trong mảng => trả về phần tử cần tìm, trả về undefined nếu k tìm thấy, không làm thay đổi mảng ban đầu
  // const findExam = [
  //   { 
  //     name: 'Son1', 
  //     value: 1
  //   },
  //   { 
  //     name: 'Son3', 
  //     value: 3
  //   },
  //   { 
  //     name: 'Son2', 
  //     value: 2
  //   }
  // ];
  // const resultFind = findExam.find(item => item.name === 'Son1');
  // console.log(resultFind);

// 12. findIndex:  tìm kiếm vị trí phần tử đầu tiên trong mảng object => trả về vị trí, trả về -1 nếu k tìm thấy, không làm thay đổi mảng ban dầu
  // const findIndexExam = [
  //   { 
  //     name: 'Son1', 
  //     value: 1
  //   },
  //   { 
  //     name: 'Son3', 
  //     value: 3
  //   },
  //   { 
  //     name: 'Son2', 
  //     value: 2
  //   },
  //   { 
  //     name: 'Son3', 
  //     value: 4
  //   },
  // ];
  // const resultFindIndex = findIndexExam.findIndex(item => item.name === 'Son5');
  // console.log(resultFindIndex);

// 13: indexOf: tìm kiếm vị trí phần tử đầu tiên trong mảng string => trả về vị trí, trả về -1 nếu k tìm thấy, không làm thay đổi mảng ban dầu

  // const indexOfExam = ['Son', 'Son3', 'Son3', 'Son2'];
  // const resultIndexOf = indexOfExam.indexOf('Son3');
  // console.log(resultIndexOf);

// 14: lastIndexOf: tìm kiếm vị trí phần tử cuối cùng trong mảng string => trả về vị trí, trả về -1 nếu k tìm thấy, không làm thay đổi mảng ban dầu

  // const indexOfExam = ['Son', 'Son2', 'Son3', 'Son2'];
  // const resultIndexOf = indexOfExam.lastIndexOf('Son2');
  // console.log(resultIndexOf);

// sài nhiều 15: filter: lọc mảng với điều kiện => trả về mảng mới, trả mảng rỗng nếu k có pt nào thỏa đk, không làm thay đổi mảng ban đầu
  const bag = [
    { 
      id: '1',
      name: 'gau', 
      quantity: 1
    },
    { 
      id: '2',
      name: 'Son3', 
      quantity: 3
    },
    { 
      id: '3',
      name: 'Son2', 
      quantity: 2
    },
    { 
      id: '4',
      name: 'Son3', 
      quantity: 0
    },
  ];

  const resultFilter = bag.filter(item => item.id !== '4');
  console.log(resultFilter);

// 16. includes: Kiểm tra phần tử có trong mảng hay k
  const indexOfExam = ['Son', 'Son2', 'Son3', 'Son2'];
  const isExist = indexOfExam.includes('Son4');
  console.log(isExist);
  
// 17: forEach: duyệt mảng, không trả về dữ liệu
// 18: map: duyệt mảng, trả về 1 mảng mới gồm các phần tử đã thay đổi theo mong muốn của chúng ta. không làm thay đổi mảng ban đầu
//  const mapExam = [
//     { 
//       name: 'Son1', 
//       value: 1
//     },
//     { 
//       name: 'Son3', 
//       value: 3
//     },
//     { 
//       name: 'Son2', 
//       value: 2
//     },
//     { 
//       name: 'Son3', 
//       value: 4
//     },
//   ];
//   const resultMap = mapExam.map(item => {
//     return {
//       ...item,
//       value: item.value * 10
//     }
//   });
//   console.log(resultMap);

// 19. reduce: trả về 1 kết quả cuối cùng mà chúng ta mong muốn. không làm thay đổi mảng ban đầu
  // const reduceExam = [1, 2, 3];
  // const result = reduceExam.reduce((total, curr) => {
  //   return total += currentItem;
  // }, 0);
  // console.log(result);

  
  
  console.log(lineItems);
    
  const sum = (currentItem, total) => total += currentItem;
  
  const lineItems = [
    { description: 'Eggs', quantity: 1, price: 10, total: 0},
    { description: 'Cheese', quantity: 3, price: 12, total: 0},
    { description: 'Butter', quantity: 2, price: 32, total: 0}
  ];

  lineItems.forEach((element, index) => {
    lineItems[index].total = element.price * element.quantity;
  });
  
  // const total = lineItems.map(item => ({
  //   ...item,
  //   total: item.price * item.quantity
  // }))

    const result = lineItems.reduce((curr, result) => curr.total += result, 0);
    console.log(result);

  // -----------------------------------

