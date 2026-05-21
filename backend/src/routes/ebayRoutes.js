const express = require("express");

const {
  createEbayListing,
  updateEbayListing
} = require("../controllers/ebayController");

const router = express.Router();

router.post("/listing/create", createEbayListing);
router.post("/listing/update/:id", updateEbayListing);

module.exports = router;