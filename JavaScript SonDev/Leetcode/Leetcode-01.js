// var twoSum = function (nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       let sum = nums[i] + nums[j];
//       if (sum === target) {
//         return [i, j];
//       }
//     }
//   }
// };

var twoSum = function (nums, target) {
  const hashMap = {};
  for (let i = 0; i < nums.length; i++) {
    let remain = target - nums[i];
    if (hashMap[nums[i]] === undefined) {
      hashMap[remain] = i;
      continue;
    }
    console.log(hashMap);
    return [hashMap[nums[i]], i];
  }
};

// let nums = [2, 7, 11, 15];
// let nums = [3, 2, 4];
let nums = [3,3];
const target = 6;
// twoSum(nums, target);

console.log(twoSum(nums, target));
