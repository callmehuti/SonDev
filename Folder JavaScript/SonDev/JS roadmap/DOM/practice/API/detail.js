const pokeDetailUrl = document.URL;
console.log(pokeDetailUrl);

const handlePokeDetail = async () => {
  try {
    const [pokeUrl, pokeName] = pokeDetailUrl.split("=");
    const endPoint = `pokemon/${pokeName}`;
    const pokeDetail = await http.get(endPoint, "");
    // console.log(pokeDetail);
    return pokeDetail;
  } catch (err) {
    console.log(`Error fetching pokedetail: ${err}`);
  }
};

const pokemonEle = document.querySelector(".pokemon");
const versionDisplay = pokemonEle.querySelector(".version-display");
let totalDoubleDmg = [];
let totalHalfDmg = [];

// const displayVersion = (pokeName, displayVersion) => {
//   // JSON.parse(displayVersion).innerHTML = pokeName;
//   console.log("--- ", typeof displayVersion);
//   console.log(JSON.parse(displayVersion));
// };

const weaknessesHandle = async (url) => {
  try {
    const weaknessesDetail = await http.get(null, null, url);

    // console.log("weaknessesDetail: ", weaknessesDetail);

    const doubleDamageFrom =
      weaknessesDetail.damage_relations.double_damage_from;
    // console.log("doubleDamageFrom: ", doubleDamageFrom);
    const halfDamageFrom = weaknessesDetail.damage_relations.half_damage_from;
    // console.log("halfDamageFrom: ", halfDamageFrom);
    // [[{}]
    totalDoubleDmg.push(...doubleDamageFrom);
    totalHalfDmg.push(...halfDamageFrom);
    // console.log("totalDoubleDmg", totalDoubleDmg);
    // console.log("totalHalfDmg: ", totalHalfDmg);

    // doubleDamageFrom.forEach((objDoubleDmg) => {
    //   // console.log("objDoubleDmg", objDoubleDmg);
    //   if (
    //     !halfDamageFrom.some((objHalfDmg) => {
    //       // console.log("objHalfDmg", objHalfDmg);
    //       return objHalfDmg.name === objDoubleDmg.name;
    //     })
    //   ) {
    //     weaknessesType.push(objDoubleDmg.name);
    //   }
    // });

    // [{}] index === 'object'
    // findIndex

    // -----

    // console.log(weaknessesType);
  } catch (err) {
    console.log(`Error fetching weaknesses: ${err}`);
  }
};

const displayVersion = (pokeName) => {
  versionDisplay.innerHTML = pokeName;
};

const colorStat = (baseStat, statEle) => {
  const maxStat = 100;
  // 100 15
  // 60 9
  const hp = (baseStat * 15) / maxStat;
  for (let index = 0; index < 15; index++) {
    if (index >= 15 - hp) {
      statEle.innerHTML += `<li class="color-stat"></li>`;
      continue;
    }
    statEle.innerHTML += `<li></li>`;
  }
};

const renderDetail = async () => {
  const pokeDetailObj = await handlePokeDetail();
  // console.log(pokeDetailObj);
  if (!pokeDetailObj) {
    return;
  }

  const pokeHeading = pokemonEle.querySelector("h2");
  const pokeImg = pokemonEle.querySelector(".pokemon-img");
  const pokeVersion = pokemonEle.querySelector(".versions-detail");
  const pokeHeight = pokemonEle.querySelector(".height");
  const pokeWeight = pokemonEle.querySelector(".weight");
  const pokeAbilities = pokemonEle.querySelector(".abilities");
  const typeDetail = pokemonEle.querySelector(".type-detail");
  const weaknessesEle = pokemonEle.querySelector(".weaknesses-detail");
  // const hpStatEle = pokemonEle.querySelector(".hp-stat");
  // const attackStatEle = pokemonEle.querySelector(".attack-stat");
  // const defStatEle = pokemonEle.querySelector(".def-stat");
  // const specialAttackStatEle = pokemonEle.querySelector(".specialattack-stat");
  // const specialDefStatEle = pokemonEle.querySelector(".specialdef-stat");
  // const speedStatEle = pokemonEle.querySelector(".speed-stat");

  const statContainer = pokemonEle.querySelector(".stat-container");

  const statObj = {
    hp: "hp-stat",
    attack: "attack-stat",
    defense: "def-stat",
    "special-attack": "specialattack-stat",
    "special-defense": "specialdef-stat",
    speed: "speed-stat",
  };

  for (const pokeStat of statContainer.childNodes) {
    if (!pokeStat.classList) continue;
    const [class1, class2] = pokeStat.classList;
    for (const stat of pokeDetailObj.stats) {
      if (class2 === statObj[stat.stat.name])
        colorStat(stat.base_stat, pokeStat);
    }
  }

  pokeHeading.innerHTML = `${pokeDetailObj.species.name} ${pokeDetailObj.id}`;
  pokeImg.setAttribute("src", `${pokeDetailObj.sprites.back_default}`);

  const pokeVersions = pokeDetailObj.game_indices;
  for (const versionObj of pokeVersions) {
    pokeVersion.innerHTML += `<p onclick=
    "displayVersion('${versionObj.version.name}')">${versionObj.version.name}</p>`;
  }

  pokeHeight.innerHTML = `Height: ${pokeDetailObj.height}`;
  pokeWeight.innerHTML = `Weight: ${pokeDetailObj.weight}`;

  for (const pokeAbility of pokeDetailObj.abilities) {
    pokeAbilities.innerHTML += `<p>${pokeAbility.ability.name}</p>`;
  }

  for (const pokeType of pokeDetailObj.types) {
    typeDetail.innerHTML += `<p>${pokeType.type.name}</p>`;
    await weaknessesHandle(pokeType.type.url);
  }

  // const weaknessesType = totalDoubleDmg.filter((objDoubleDmg) => {
  //   if (
  //     totalHalfDmg.findIndex(
  //       (objHalfDmg) => objHalfDmg.name === objDoubleDmg.name
  //     ) === -1
  //   ) {
  //     return objDoubleDmg;
  //   }
  // });

  // arr = [1,2,3]
  /*
  const result = arr.filter(number => number > 3);
  */

  const weaknessesType = totalDoubleDmg.filter(
    (objDoubleDmg) =>
      totalHalfDmg.findIndex(
        (objHalfDmg) => objHalfDmg.name === objDoubleDmg.name
      ) === -1
  );

  for (const objWeaknesses of weaknessesType) {
    weaknessesEle.innerHTML += `<p>${objWeaknesses.name}</p>`;
  }

  // const statObj = {
  //   hp: hpStatEle,
  //   attack: attackStatEle,
  //   defense: defStatEle,
  //   "special-attack": specialAttackStatEle,
  //   "special-defense": specialDefStatEle,
  //   speed: speedStatEle,
  // };

  // for (const stat of pokeDetailObj.stats) {
  //   colorStat(stat.base_stat, statObj[stat.stat.name]);
  // }
};

renderDetail();
