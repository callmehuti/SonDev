const bcrypt = require("bcrypt");
const { createUserService, loginService } = require("../services/user.service");

const createUserController = async (body) => {
  try {
    const hashPassword = await bcrypt.hash(body.password, 12);
    console.log(hashPassword);
    body.password = hashPassword;
    return await createUserService(body);
  } catch (error) {
    console.log(error);
  }
};

const loginController = async (body) => {
  try {
    return await loginService(body);
  } catch (error) {
    console.log(error);
  }
}

module.exports = { createUserController, loginController };
