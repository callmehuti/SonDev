const arr = [1, 2];
console.log("length: ", arr.length);


const test = arr.filter(item => {
  if (arr.length < 3) {
    console.log(item);
  }
})

