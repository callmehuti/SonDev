const arr = [1,2,3,4,5,6,7,8,9,10]
const result = arr.reduce((accum, currentValue) => {
  if (currentValue % 2 === 0) return accum + currentValue;
}, 0)

console.log(result);