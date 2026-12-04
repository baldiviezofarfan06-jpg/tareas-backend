const router = require("express").Router();
const auth = require("../middlewares/auth");
const ctrl = require("../controllers/categoryController");

router.use(auth);
router.get("/", ctrl.list);
router.get("/:id", ctrl.get);
router.post("/", ctrl.create);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;