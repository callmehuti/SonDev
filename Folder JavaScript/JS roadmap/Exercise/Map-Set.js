// Dễ

// 01. Viết một hàm nhận vào một mảng và trả về một mảng mới chỉ chứa các giá trị duy nhất
  // Input: [1, 2, 2, 3, 4, 4, 5]
  // Output: [1, 2, 3, 4, 5];
// -------------------------------

// 02. Đếm Số Lần Xuất Hiện của Các Từ trong Một Chuỗi
  // Input: "This is a simple string. This is another simple string.";
  // Output:  
    // {
    //   "This", 2,
    //   "is", 2,
    //   "a", 1,
    //   "simple", 2,
    //   "string.", 2,
    //   "another", 1
    // }

// -------------------------------
// 02. Đếm Số Lần Xuất Hiện của Các Từ trong Một Chuỗi
  // Input: const inputString = "This is a simple string. This is another simple string.";
  // Output:  
    // {
    //   "This", 2,
    //   "is", 2,
    //   "a", 1,
    //   "simple", 2,
    //   "string.", 2,
    //   "another", 1
    // }

// 03. Cho một mảng số và số target, trả về vị trí của 2 số mà tổng của chúng bằng target.

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Giải thích: Bởi vì nums[0] + nums[1] == 9, nên trả về [0, 1].


// Input: nums = [3,2,4], target = 6
// Output: [1,2]
// Giải thích: Bởi vì nums[1] + nums[2] == 6, nên trả về [1, 2].

// Input: nums = [3,3], target = 6
// Output: [0,1]
// Giải thích: Bởi vì nums[0] + nums[1] == 6, nên trả về [0, 1].
 
const nums = [2,7,11,15];
const target = 9;

const twoSum = (nums, target) => {

}

const result = twoSum(nums, target);
console.log(result);