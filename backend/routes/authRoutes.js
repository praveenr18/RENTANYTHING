
const express = require("express");
const router = express.Router();

const {
    registerRenter,
    loginRenter,
    registerOwner,
    loginOwner
} = require("../controller/authController");

router.post("/registerrenter", registerRenter);
router.post("/loginrenter", loginRenter);

router.post("/registerowner", registerOwner);
router.post("/loginowner", loginOwner);

module.exports = router;
