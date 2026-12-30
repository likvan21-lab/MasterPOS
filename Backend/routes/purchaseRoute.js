const express = require("express");
const router = express.Router();
const {
  createPurchase,
  getAllPurchases,
  getPurchase,
} = require("../controller/purchaseController");

router.route("/").post(createPurchase).get(getAllPurchases);
router.route("/:id").get(getPurchase);

module.exports = router;