const User = require('../models/user')

const registerUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body

    //if (!name || !email || !password) {
      //return res.status(400).json({
        //success: false,
       // message: 'Name, email, and password are required',
     // })
   // }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered',
      })
    }

    const data = new User({
      name,
      email,
      password,
      age,
    })

    await data.save()

    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      user: {
        name: data.name,
        email: data.email,
        age: data.age,
      },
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
    return res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message,
    })
  }
}

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({
        success: false,
         message: 'Username and password are required',
      })
    }

    const user = await User.findOne({
      $or: [{ email: username }, { name: username }],
    })

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        name: user.name,
        email: user.email,
        age: user.age,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error.message,
    })
  }
}

module.exports = {
  registerUser,
  loginUser,
}