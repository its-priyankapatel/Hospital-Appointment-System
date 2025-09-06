import bcrypt from "bcrypt";
import { User } from "../model/userModel.js";
import jwt from "jsonwebtoken";

export const RegisterController = async (req, res) => {
  try {
    const { username, password, email, role } = req.body;

    // Check required fields
    if (!username || !password || !role || !email) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    // Validate role
    if (role !== "doctor" && role !== "patient") {
      return res.status(400).send({
        success: false,
        message: "Role should be doctor or patient",
      });
    }

    // Check if user already exists
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).send({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      username,
      password: hashedPassword,
      email,
      role,
    });

    await newUser.save();

    return res.status(201).send({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const LoginController = async (req, res) => {
  try {
    const { username, password } = req.body;

    // check required fields
    if (!username || !password) {
      return res.status(400).send({
        success: false,
        message: "Username and password are required",
      });
    }

    // check if user exists
    const userExist = await User.findOne({ username });
    if (!userExist) {
      return res.status(400).send({
        success: false,
        message: "User does not exist",
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, userExist.password);
    if (!isMatch) {
      return res.status(400).send({
        success: false,
        message: "Invalid password",
      });
    }

    // generate JWT token
    const token = jwt.sign(
      {
        id: userExist._id,
        username: userExist.username,
        role: userExist.role,
      },
      process.env.SECRET_KEY,
      { expiresIn: "7d" }
    );

    return res.status(200).send({
      success: true,
      message: "User login successfully",
      token,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Internal Server Error",
    });
  }
};
