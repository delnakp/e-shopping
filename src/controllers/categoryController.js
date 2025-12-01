const Category = require("../models/Category");
const catchAsync = require('../utils/simpleCatch');
const {AppError} = require('../middlewares/errorHandler');      
// Load category page
exports.showCategories = catchAsync(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const totalCategories = await Category.countDocuments();
  const categories = await Category.find()
    .populate("parentCategory", "name")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalPages = Math.ceil(totalCategories / limit);

  res.render("layouts/admin", {
    title: "E-shopping",
    content: "categories",
    categories,
    currentPage: page,
    totalPages,
  });
});

// Create Category
exports.createCategory = catchAsync(async (req, res, next) => {
  const { name, description, parentCategory } = req.body;

  if (!name) return next(new AppError("Category name is required", 400));

  await Category.create({
    name,
    description,
    parentCategory: parentCategory || null,
  });

  res.redirect("/categories");
});

// Update Category
exports.updateCategory = catchAsync(async (req, res, next) => {
   const { id } = req.params;
   req.body.parentCategory = req.body.parentCategory || null;
   await Category.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.redirect("/categories");
});

// Delete Category
exports.deleteCategory = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  await Category.findByIdAndDelete(id);

  res.redirect("/categories");
});
