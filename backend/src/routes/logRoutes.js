const express = require("express");
const { getAllLogs } = require("../controllers/logController");

const router = express.Router();

/**
 * Tüm API işlem loglarını listeler.
 */
router.get("/", getAllLogs);

module.exports = router;