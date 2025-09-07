fetch("http://localhost:8000/posts")
  .then((res) => res.json())
  .then((data) => console.log(data));
