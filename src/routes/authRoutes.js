const router = require("express").Router();
const ctrl = require("../controllers/authController");

router.post("/register", ctrl.register);
router.get("/verify/:token", ctrl.verify);
router.post("/login", ctrl.login);

module.exports = router;