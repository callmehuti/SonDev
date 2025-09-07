// framework
const express = require("express");
const dotenv = require("dotenv");
const connect = require("./connectDB");
const bodyParser = require("body-parser");
const {
  createUserController,
  loginController,
} = require("./controllers/user.controller");
dotenv.config();

console.log(process.env.DATABASE);

const app = express();
app.use(bodyParser.json());
connect();

app.get("/api", (req, res) => {
  console.log(req.query);
  return res.send({
    result: true,
    data: "123",
  });
});

app.post("/api/signup", async (req, res) => {
  try {
    const body = req.body;
    if (!body?.userName || !body?.password || !body?.fullName) {
      return res.status(400).send({
        result: false,
        error: "Missing some fields",
      });
    }
    const response = await createUserController(body);
    let status = 201;
    if (!response.result) {
      status = 200;
    }
    return res.status(status).send(response);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});


app.post("/api/signin", async (req, res) => {
  try {
    const body = req.body;
    if (!body?.userName || !body?.password) {
      return res.status(400).send({
        result: false,
        error: "Missing some fields",
      });
    }
    const response = await loginController(body);
    let status = 200;
    if (!response.result) {
      status = 404;
    }
    console.log(response);
    return res.status(status).send(response);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});

app.listen(3300, () => {
  console.log("Connect to http://localhost:3300");
});
