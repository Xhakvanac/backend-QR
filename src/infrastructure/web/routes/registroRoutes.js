const express = require("express");
const RegistroController = require("../controllers/RegistroController");

const router = express.Router();

router.post("/", RegistroController.create);

module.exports = router;
