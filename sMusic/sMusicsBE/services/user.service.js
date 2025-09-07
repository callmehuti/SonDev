const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/jwt.util");

const createUserService = async (body) => {
  try {
    const { userName } = body;
    const findUser = await userModel.findOne({ userName });
    console.log(findUser);
    if (findUser) {
      return {
        result: false,
        error: "Username has exist on db",
      };
    }
    const newUser = new userModel(body);
    await newUser.save();
    return {
      result: true,
      data: newUser,
    };
  } catch (error) {
    console.log(error);
  }
};

const loginService = async (body) => {
  try {
    const { userName } = body;
    const userInfo = await userModel.findOne({ userName });
    if (!userInfo) {
      return {
        result: false,
        error: "Username or password is wrong",
      };
    }
    const isMatch = bcrypt.compare(body.password, userInfo.password);
    if (!isMatch) {
      return {
        result: false,
        error: "Username or password is wrong",
      };
    }

    const token = generateToken({ userName });
    console.log(token);
    return {
      result: true,
      data: {
        userInfo,
        token,
      },
    };
  } catch (error) {
    console.log(error);
  }
};

module.exports = { createUserService, loginService };
