/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
const reverseString = function(s) {
    let pointer_left = 0;
    let pointer_right = s.length - 1;

    while (pointer_left < pointer_right) {
        // [s[pointer_left], s[pointer_right]] = [s[pointer_right], s[pointer_left]];
        let temp = s[pointer_left];
        s[pointer_left] = s[pointer_right];
         s[pointer_right] = temp;

        pointer_left++;
        pointer_right--;
    }

    return s;
};

const s = ["H","a","n", "o", "b","a","h"]
console.log(s);
reverseString(s);
console.log(s);
