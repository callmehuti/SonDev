const url = "https://pokeapi.co/api/v2/";

async function getData() {
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
}

getData();
