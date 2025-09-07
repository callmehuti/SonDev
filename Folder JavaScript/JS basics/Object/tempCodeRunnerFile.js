const arr17 = [1, 2, 2, 3, 3, 3, 4];

const obj17 = {};

for (const value of arr17) {
  if(obj17[value] === undefined) {
    obj17['element'] = value;
  }
}
console.log(obj17);
for (const property in obj17) {
  console.log(property);
}