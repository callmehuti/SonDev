const pokeCardsEle = document.getElementsByClassName("poke-cards");
const searchBtnEle = document.getElementById("searching");
const filterTypeEle = document.getElementById("filterPoke");
let pokeArr = [];
const urlPage = document.URL;

// Pagination
const firstPageEle = document.querySelector(".pagination .first-page");
const prevPageEle = document.querySelector(".pagination .prev-page");
const currentPageEle = document.querySelector(".pagination .current-page");
const nextPageEle = document.querySelector(".pagination .next-page");
const lastPageEle = document.querySelector(".pagination .last-page");

let currentPage = 1;
let limit = 50;
let count = 0;

const goPrevPage = async (event) => {
  if (currentPage === 1) {
    return;
  }
  currentPage--;
  await navigationPage();
};

const goNextPage = async (event) => {
  const finalPage = Math.floor(count / limit);
  if (currentPage >= finalPage) {
    return;
  }
  currentPage++;
  await navigationPage();
};

const navigationPage = async () => {
  currentPageEle.innerHTML = currentPage;
  const offset = currentPage * limit - limit;
  pokeArr = await getAllPokemon(offset);
  await renderAll(pokeArr);
};

const getAllPokemon = async (offset = 0) => {
  const endPoint = `pokemon`;
  const params = `?offset=${offset}&limit=${limit}`;
  const response = await http.get(endPoint, params);
  // console.log(allPokemon);
  count = response.count;
  console.log("--", count);
  return response.results;
};

// khai báo async, là cho người ta biết, hàm này, sẽ trả về 1 kết quả (promise) gì đó, trong tương lai, khi hàm này được thực hiện xong

// await, là đợi

const getDetail = async (pokeUrl) => {
  const pokeDetail = await http.get(null, null, pokeUrl);
  // console.log(pokeDetail);
  return pokeDetail;
};

const getAllType = async () => {
  const endPoint = "type";
  const getPokeTypes = await http.get(endPoint, "");
  // console.log(getPokeTypes.results);
  return getPokeTypes.results;
};

const renderFilterType = async (pokeTypes) => {
  for (const typeObj of pokeTypes) {
    filterTypeEle.innerHTML += `<option value="${typeObj.name}">${typeObj.name}</option>`;
  }
};

const getFilterType = async (event) => {
  const typesValue = event.target.value;
  const endPoint = `type/${typesValue}`;
  const response = await http.get(endPoint, "");
  const pokeArr = response.pokemon.map((item) => ({
    name: item.pokemon.name,
    url: item.pokemon.url,
  }));
  console.log(pokeArr);
  await renderAll(pokeArr);
};

// const arr = [{pokemon: {name, url}, slot}]
// const arr = [{name, url}]

const searchPoke = (event) => {
  // event.preventDefault();
  const pokeName = event.target.value.toLowerCase();
  const searchingPoke = pokeArr.filter((pokemonObj) =>
    pokemonObj.name.includes(pokeName)
  );
  renderAll(searchingPoke);
};

const init = async () => {
  pokeArr = await getAllPokemon();
  await renderAll(pokeArr);
  const pokeTypes = await getAllType();
  await renderFilterType(pokeTypes);
};

const debounce = (callbackF, delay) => {
  let timeout;
  return function (event) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      console.log(event);
      callbackF(event);
    }, delay);
  };
};

const renderAll = async (pokeArr) => {
  pokeCardsEle[0].innerHTML = "";

  for (const obj of pokeArr) {
    const pokeUrl = obj.url;
    const eachPoke = await getDetail(pokeUrl);
    const pokeType = eachPoke.types;
    // console.log(pokeType);
    let type = "";
    for (const objType of pokeType) {
      type += `<div class="poke-type">${objType.type.name}</div>`;
    }
    pokeCardsEle[0].innerHTML += `<a href = "http://127.0.0.1:5500/JS%20roadmap/DOM/practice/API/detail.html?name=${
      obj.name
    }" class="poke-card">
    <div class="poke-img"><img src="${
      eachPoke.sprites.back_default || eachPoke.sprites.front_default
    }" alt="${obj.name}"/></div>
    <div id="poke-id">#${eachPoke.id}</div>
    <div class="poke-name">${obj.name}</div>
    <div class="poke-types">
      ${type}
    </div>
  
  </a>`;
  }
};

// abc ? 123 : null;
// ${obj.abc && "123"}
// arrNew && arrNew.length && arrNew.forEach()
// console.log(false && "123");

let returnedFunction = debounce(searchPoke, 300);

// Pagination
// firstPageEle.addEventListener("click", goFirstPage);
prevPageEle.addEventListener("click", goPrevPage);
nextPageEle.addEventListener("click", goNextPage);
// lastPageEle.addEventListener("click", goLastPage);
// End of Pagination

searchBtnEle.addEventListener("input", returnedFunction);
filterTypeEle.addEventListener("change", getFilterType);

// searchBtnEle.addEventListener("input", searchPoke);

init();
