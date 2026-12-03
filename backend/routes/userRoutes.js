<<<<<<< HEAD
const express = require("express");
const router = express.Router();
=======
const express = require("express")
const router = express.Router()
>>>>>>> origin/main

const {
  registerUser,
  loginUser,
  getUsers,
<<<<<<< HEAD
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile", authmiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile accessed successfully",
    user: req.user,
  });
});
router.get("/getUsers", authmiddleware, getUsers);

module.exports = router;
=======
} = require("../controller/userController")

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/getUsers", getUsers)

module.exports = router
>>>>>>> origin/main
