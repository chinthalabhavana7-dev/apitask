const express = require("express");
const router = express.Router();

const controller = require("./items.controller");

// GET all
router.get("/", controller.getItems);

// POST add
router.post("/", controller.createItem);

// DELETE
router.delete("/:id", controller.removeItem);

module.exports = router;