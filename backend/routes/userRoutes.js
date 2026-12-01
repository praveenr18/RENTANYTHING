const express = require("express")
const router = express.Router()
const {
  registerOwner,
  loginOwner,
  loginRenter,
  registerRenter,
  getusers
} = require("../controller/userController")
router.post("/registerowner", registerOwner)
router.post("/loginowner", loginOwner)
router.post("/registerrenter", registerRenter)
router.post("/loginrenter", loginRenter)

module.exports = router;