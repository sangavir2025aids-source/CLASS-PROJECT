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
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    })
  }
}
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password")

    return res.status(200).json({
      success: true,
      users,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not get users",
      error: error.message,
    })
  }
}
module.exports = {
    registerUser,
    loginUser,
    getUsers,
}