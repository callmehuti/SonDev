const obj1 = { a: 1, b: { c: 2, d: { e: 3 } } };

for (let key in obj1) {
  if (obj1[key] === 1) {
    console.log("This");
  }
}