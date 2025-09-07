if (localStorage.getItem("accessToken")) {
  window.location.href =
    "http://127.0.0.1:5500/JS%20roadmap/DOM/practice/API/pokemon.html";
}

const loginFormEle = document.forms["login"];

const loginAction = async (event) => {
  event.preventDefault();
  const getUsername = loginFormEle["username"].value;
  const getPwd = loginFormEle["pwd"].value;
  const getRmbMe = loginFormEle["rmbme"].value;
  const body = {
    email: getUsername,
    password: getPwd,
  };
  const url = "https://smusic-be.vercel.app/api/login";
  const response = await http.post(body, url);
  console.log(response);
  const getData = response.data;
  const { result, success } = getData;
  if (result?.accessToken && result?.userInfo) {
    const accessToken = result.accessToken;
    const name = result.userInfo.name;
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("name", name);
    window.location.href =
      "http://127.0.0.1:5500/JS%20roadmap/DOM/practice/API/pokemon.html";
    return;
  }

  console.log("Login not successfully");
};

loginFormEle.addEventListener("submit", loginAction);
