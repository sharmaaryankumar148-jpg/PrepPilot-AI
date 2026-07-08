const express = require("express");
const router = express.Router();

const accountController = require("../controllers/account.controller");
const { verifyToken } = require("../middleware/verifyToken.middleware");

router.post("/register", accountController.registerAccount);
router.post("/login", accountController.loginAccount);
router.get("/logout", accountController.logoutAccount);
router.get("/get-me", verifyToken, accountController.getCurrentAccount);

module.exports = router;
