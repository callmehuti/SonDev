// https://leetcode.com/problems/reverse-string/description/

// var reverseString = function(s) {
//     let pointer_one = 0;
//     let pointer_two = s.length - 1;

//     while (pointer_one < pointer_two) {
//       let temp = s[pointer_one];
//       s[pointer_one] = s[pointer_two];
//       s[pointer_two] = temp;

// [s[i], s[j]] = [s[j], s[i]];

//       pointer_one++;
//       pointer_two--;
//     }
// };

// let s1 = ["h", "e", "l", "l", "o"];
// let s2 = ["H", "a", "n", "n", "a", "h"];
// reverseString(s1);
// console.log(s1);

// https://leetcode.com/problems/valid-anagram/description/

//https://leetcode.com/problems/is-subsequence/

var isSubsequence = function (s, t) {
  let s_pointer = 0;
  let t_pointer = 0;

  while (s_pointer < s.length && t_pointer < t.length) {
    if (s[s_pointer] === t[t_pointer]) {
      s_pointer++;
    }
    t_pointer++;
  }

  return s_pointer === s.length;
};

console.log(isSubsequence("abc", "ahbgdc")); // Output: true

// a b c
// a h b g d c

