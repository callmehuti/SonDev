// a,b,c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z

let sentence = "Vo Hung Tin";

let countChar = function (sentence) {
  const object = {};

  for (const key of sentence) {
    if (key !== " ") {
      const lowercaseKey = key.toLowerCase();
      if (object[lowercaseKey] === undefined) {
        object[lowercaseKey] = 1;
        continue;
      }
      object[lowercaseKey]++;
    }
  }

  return console.log(object);
};

countChar(sentence);
