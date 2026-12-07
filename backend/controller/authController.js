const User = require("../models/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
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


// LOGIN FUNCTION
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const validpassword = await bcrypt.compare(password, user.password);

        if (!validpassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRE
            }
        )
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: user,
            token: token
        });

    } catch (error) {
       next(error);
    }
};
// const getusers = async (req, res) => {
//     try {
//         const users = await User.find().select("-password"); 
//         res.status(200).json({
//             success: true,
//             message: "Data fetched",
//             data: users
//         })
//     } catch (error) { 
//         res.status(500).json({
//             success: false,
//             message: error.message
//         })
//     }  
// };
//
        

module.exports = { registerUser,loginUser}