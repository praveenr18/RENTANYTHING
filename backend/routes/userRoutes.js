const express = require("express")
const router = express.Router()
const {
  registerOwner,
  loginOwner,
  loginRenter,
  registerRenter,
  getusers
} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/registerowner", registerOwner)
router.post("/loginowner", loginOwner)
router.post("/registerrenter", registerRenter)
router.post("/loginrenter", loginRenter)
router.get("/getUsers",
  authmiddleware,
  authorizedrole("admin"),
  getusers
)


module.exports = router;