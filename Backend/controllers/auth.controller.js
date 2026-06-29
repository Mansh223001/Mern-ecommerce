import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// signupUser controller
export const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// loginUser controller
export const loginUser = async (req, res) => {
  try {
     console.log("BODY:", req.body);
    const { email, password } = req.body;
    
    // Check if user already exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ 
        message: "User not found" 
     });
    }

    // Compare password
    const match = await bcrypt.compare(
        password, 
        user.password
    );

    if (!match) {
      return res.status(400).json({
        message: "Invaild credentials",
      });
    }

    // Genrate JWT Token
    const token = jwt.sign(
      { 
        userId: user._id, 
        email: user.email 
    },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
   console.error("Login Error:", error)

    res.status(500).json({ 
        message: "Server error", error 
    });
  }
};
