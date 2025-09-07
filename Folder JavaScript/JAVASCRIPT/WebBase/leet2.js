let sentence = "thequickbrownfoxjumpsoverthelazydog";

let checkIfPangram = function (sentence) {
  const unique = {};

  for (const key of sentence) {
    if (unique[key] === undefined) {
      unique[key] = 1;
    }
  }

  return Object.keys(unique) === 26;
};

checkIfPangram(sentence);


