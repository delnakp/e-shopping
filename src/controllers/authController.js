const User = require('../models/User');
const catchAsync = require('../utils/simpleCatch');
const {AppError} = require('../middlewares/errorHandler');         

// login user
exports.loginUser = catchAsync(async (req, res, next) => {
   const { email, password } = req.body;

  try {
    
    const user = await User.findOne({ email }).select("+password"); 
   
    if (!user) {
       return next(new AppError('Invalid email or password', 400));
    }

    // 2. Compare provided password with hashed password in DB
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return next(new AppError('Invalid email or password1', 400));
    }

    //res.status(200).json({ message: "Login successful", user: { id: user._id, name: user.name, email: user.email } });
    req.session.user = {
       id: user._id, 
      name: user.name, 
      email: user.email,
       role: user.role
  };
  req.session.save((err) => {
        
        if (err) {
           return next(new AppError("Session error", 500));
           return res.redirect("/auth/login");
        }
        return res.redirect("/auth/register");
    });
   
  } catch (err) {
     console.log(err);
    return next(new AppError('Server error', 500));
    //res.status(500).json({ error: "Server error" });
   
  }
});

// Logout
exports.logoutUser = catchAsync((req, res,next) => {
    
    try {
       req.session.destroy((err) => {
        if (err) return res.redirect("/auth/login");
        res.clearCookie("connect.sid");
        res.redirect("/auth/login");
    });
      
    } catch (err) {
    return next(new AppError('Server error', 500));
    //res.status(500).json({ error: "Server error" });
  }
});



// Form: Create user
exports.showRegister =  catchAsync(async (req, res, next) => {
  res.render("layouts/admin",{title:"E-shopping", content:"users"});
});

// Create user

 exports.registerUser = catchAsync(async (req, res, next) => {

  const {
    name,
    mobile,
    email,
    address,
    gender,
    role,
    
  } = req.body;

  // 1. Check email already exists
  const existingEmail = await User.findOne({ email });
  if (existingEmail) return next(new AppError("Email already registered", 400));

  // 2. Check mobile already exists
  const existingMobile = await User.findOne({ mobile });
  if (existingMobile) return next(new AppError("Mobile number already exists", 400));

  // 3. Handle image (if multer used)
  // let imageFile = "default.jpg";
  // if (req.file) {req.file.filename;
     imageFile = "cnfjkfkhbgfkhbg";
  // }
   password="123456";
  // 4. Create user
  const newUser = await User.create({
    name,
    mobile,
    email,
    address,
    gender,
    role,
    password,
    image: imageFile,
    status: "employee",         // default from model
    terminationDate: null       // default
  });

  // 5. Flash success message
  // .flash("success", "Registration successful!");

  // 6. Auto-login (optional)
  // req.session.user = {
  //   id: newUser._id,
  //   name: newUser.name,
  //   email: newUser.email,
  //   role: newUser.role
  // };

  // 7. Redirect to dashboard
  return res.redirect("auth/register");
});


exports.listUsers = catchAsync(async (req, res, next) => {
  // Get current page from query params, default = 1
  const page = parseInt(req.query.page) || 1;
  const limit = 5; // users per page
  const skip = (page - 1) * limit;

  // Total users count
  const totalUsers = await User.countDocuments();

  // Fetch paginated users
  const users = await User.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  // Calculate total pages
  const totalPages = Math.ceil(totalUsers / limit);

  res.render('layouts/admin', {
    users,
    currentPage: page,
    totalPages,
    title:"E-shopping", 
    content:"users"
  }); 
});
