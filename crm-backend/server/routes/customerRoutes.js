const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  create,
  getAll,
  update,
  delete: removeCustomer,
} = require("../controllers/customerController");

router.get("/", auth, getAll);
router.post("/", auth, create);
router.put("/:id", auth, update);
router.delete("/:id", auth, removeCustomer);

module.exports = router;
