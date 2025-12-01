
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

// Define status enums for clarity
const STATUS = {
  EMPLOYEE: "employee",
  EX_EMPLOYEE: "ex-employee",
};

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [3, "Name must be at least 3 characters"],
    },
    mobile: {
      type: String,
      required: [true, "Mobile number is required"],
      unique: true,
      match: [/^\d{10}$/, "Please provide a valid 10-digit mobile number"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, "Please provide a valid email"],
    },
    address: {
      type: String,
      required: [true, "Address is required"],
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: [true, "Gender is required"],
    },
    role: {
      type: String,
      enum: ["admin", "employee", "user"], // Adjust roles as needed
      default: "user",
    },
    terminationDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.EMPLOYEE,
    },
    image: {
      type: String, // store image URL or filename
      default: "default.jpg",
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // won't return password by default
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Pre-save hook to hash password
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
