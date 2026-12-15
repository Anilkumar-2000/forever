import bcrypt from "bcryptjs";
import userModel from "../models/userModel.js";
import validator from "validator";
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "Required All Fields" });
    }

    const userExits = await userModel.findOne({ email });

    if (userExits) {
      return res.json({ success: false, message: "User already exits" });
    }

    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Password must be atleast 8 characters",
      });
    }

    let hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    const user = await newUser.save();

    const token = await generateToken(user._id);

    return res.json({
      success: true,
      message: "User registered successfully",
      token: token,
    });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter a valid email" });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "Invalid Email" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.json({ success: false, message: "Invalid Password" });
    }

    const token = generateToken(user._id);

    return res.json({
      success: true,
      message: "User loggedin successfully",
      token: token,
    });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

export const adminLogin = async (req, res) => {
  const { email, password } = req.body.data;
  console.log("request body", req.body)
  console.log("email", email, "password", password);
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign(email + password, process.env.JWT_SECRET);
    return res.json({
      success: true,
      message: "Token Generated",
      token: token,
    });
  } else {
    return res.json({ success: false, message: "Invalid credentials" });
  }
};
