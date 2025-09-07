const lineItems = [
  {description: 'Eggs', quantity: 1, price: 10, total: 0},
  {description: 'Cheese', quantity: 3, price: 12, total: 0},
  {description: 'Butter', quantity: 2, price: 32, total: 0},
]

const total = lineItems.map(item => ({
  ...item,
  total: item.price * item.quantity
}))

// reduce(callbackFn, initialValue)
const result = total.reduce((result, curr) => {
  return curr.total += result;
}, 0);

// const result = total.reduce((acc, curr) => {
//   return acc + curr.total;
// }, 0);

console.log(result);
