var longestCommonPrefix = function (strs) {
  let firstWord = strs[0].split("");
  let commonPrefix = "";
  for (let index = 0; index < firstWord.length; index++) {
    const prefix = firstWord[index];

    for (let index1 = 0; index1 < strs.length; index1++) {
      const str = strs[index1];
      if (str[index] !== prefix) return commonPrefix;
    }
    commonPrefix += prefix;
  }
  return commonPrefix;
};

let strs = ["c", "acc", "ccc"];
//
console.log(longestCommonPrefix(strs));
// ['f', 'fl', 'flo', 'flow', 'flowe', 'flower']
// ['f', 'fl'] => 'fl'
