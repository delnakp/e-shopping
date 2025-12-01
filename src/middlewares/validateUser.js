exports.validateUserForm = (req, res, next) => {
  const errors = [];

  const { name, email, mobile, address, password } = req.body;

  if (!name) errors.push("Name is required");
  if (!email) errors.push("Email is required");
  if (!mobile) errors.push("Mobile is required");
  if (!address) errors.push("Address is required");
  if (!password) errors.push("Password is required");

  if (errors.length > 0) {
    req.flash("error", errors);
    return res.redirect("back");
  }

  next();
};
