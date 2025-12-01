const express = require("express");
const router = express.Router();
const {
  showCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

// View page
router.get("/", showCategories);

// CRUD
router.post("/create", createCategory);
router.post("/update/:id", updateCategory);
router.get("/delete/:id", deleteCategory);

module.exports = router;
