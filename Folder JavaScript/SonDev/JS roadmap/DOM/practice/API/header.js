const usernameEle = document.querySelector(".name");
const loginEle = document.querySelector(".login");
const logoutEle = document.querySelector(".logout");

const accessToken = localStorage.getItem("accessToken");
const username = localStorage.getItem("name");


if (accessToken && username) {
  usernameEle.innerHTML = username;
  loginEle.style.display = "none";
}

if (!accessToken) {
  usernameEle.style.display = "none";
  logoutEle.style.display = "none";
}

const loginAccount = () => {
  window.location.href =
    "http://127.0.0.1:5500/JS%20roadmap/DOM/practice/API/form.html";
};

const logoutAccount = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("username");
  window.location.href =
    "http://127.0.0.1:5500/JS%20roadmap/DOM/practice/API/form.html";
};

loginEle.addEventListener("click", loginAccount);
logoutEle.addEventListener("click", logoutAccount);
