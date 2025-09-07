const searchBtnEle = document.getElementById("searching");

const searchPoke = (event) => {
  event.preventDefault();
  const pokeName = event.target.value.toLowerCase();
  
}

searchBtnEle.addEventListener("input", searchPoke);