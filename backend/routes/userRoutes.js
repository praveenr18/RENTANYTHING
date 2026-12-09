const express = require("express");
const router = express.Router();
const {
    registerOwner,
    loginOwner,
    loginRenter,
    registerRenter
} = require("../controller/authController");
const {
    getusers,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");
router.post("/registerowner", registerOwner);
router.post("/loginowner", loginOwner);
router.post("/registerrenter", registerRenter);
router.post("/loginrenter", loginRenter);
router.get(
    "/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);
router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);
router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);
router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);
module.exports = router;
