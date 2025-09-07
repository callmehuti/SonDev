/**
 * @param {string} sentence
 * @return {boolean}
 */
var checkIfPangram = function(sentence) {
  const counter = {}

  for (let i=0 ; i < sentence.length; i++) {
      const char = sentence[i];
      if (!counter[char]) {
          counter[char] = 1
      } else {
          counter[char] += 1
      }
  }
  const str = 'abcdefghijklmnopqrstuvwxyz';

  for (let i = 0; i < str.length ; i++) {
      const char = str[i]
      if (counter[char] === undefined) {
          return false
      }
  }

  return true
};