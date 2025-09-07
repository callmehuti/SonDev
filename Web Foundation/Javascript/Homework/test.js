const arr = [1, 2, 3, 4];
//  index =  0, 1, 2, 3
console.log(arr.length);

for (let i = arr.length; i > 0; i--) {
  console.log(arr[i], arr[i - 1]);
  arr[i] = arr[i - 1];
  console.log(arr);
}
arr[0] = 9;
console.log(arr);
