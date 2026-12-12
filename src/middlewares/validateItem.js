export function validateItem(req, res, next) {
  const { name, quantity, condition, location, categoryId } = req.body || {};

  const errors = {};

  if (typeof name !== "string" || name.trim() === "") {
    errors.name = "Name is required and must be a non-empty string";
  }

  if (!Number.isInteger(quantity) || quantity < 0) {
    errors.quantity = "Quantity must be a non-negative integer";
  }

  if (typeof condition !== "string" || condition.trim() === "") {
    errors.condition = "Condition is required";
  }

  if (typeof location !== "string" || location.trim() === "") {
    errors.location = "Location is required";
  }

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    errors.categoryId = "Category ID must be a positive integer";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors,
    });
  }

  next();
}
