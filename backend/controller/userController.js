<<<<<<< HEAD
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body || {};

    if (!name || !email || !password || age === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password, and age are required",
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: cleanEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
      age,
    });

    await user.save();

    return res.status(201).json({
      success: true,
      message: "Stored successfully",
=======
const User = require("../models/user")
const bcrypt = require("bcryptjs")


const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body

        //if (!name || !email || !password || !age) {
           //  return res.status(400).json({
               //  success: false,
                // message: "Every field required"
            //})
       // }

        const existinguser = await User.findOne({ email })
        
        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exist"
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const data = new User({
            name,
            email,
            password: hashedPassword,
            age
        })

        await data.save()

        res.status(200).json({
            success: true,
            message: "stored successfully",
            data: data
        })

    } catch (error) {
    if(error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    if (error.code === 11000) {
        return res.status(400).json({
            success: false,
            message: "Email already exists"
        });
    }   
        res.status(500).json({
            success: false,
            message: "registration failed",
            data: error.message
        })
    }
}


const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      })
    }

    const user = await User.findOne({ email })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      })
    }

    const validPassword = await bcrypt.compare(password, user.password)

    if (!validPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      })
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
>>>>>>> origin/main
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
      },
<<<<<<< HEAD
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from the backend .env file");
    }

    const token = jwt.sign(
      { id: user._id, role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
      },
    });
=======
    })
>>>>>>> origin/main
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
<<<<<<< HEAD
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
=======
    })
  }
}
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password")
>>>>>>> origin/main

    return res.status(200).json({
      success: true,
      users,
<<<<<<< HEAD
    });
=======
    })
>>>>>>> origin/main
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not get users",
      error: error.message,
<<<<<<< HEAD
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUsers,
};
=======
    })
  }
}
module.exports = {
    registerUser,
    loginUser,
    getUsers,
}
>>>>>>> origin/main
