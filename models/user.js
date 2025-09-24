import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

let userSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minlength: [8, "min char is 8"],
  },
  password: {
    type: String,
    required: true,
  },
  role:{
    type:String,
    enum:["user","seller","admin"],
    default:"user"
  },
  resetPasswordToken: String,
  resetPasswordExpires: Date
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); 
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex"); // token plain
  this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex"); // hashed in db
  this.resetPasswordExpires = Date.now() + 15 * 60 * 1000; // 15 mins
  return resetToken;
};

let UserModel = mongoose.model("User", userSchema);
export default UserModel;
