import mongoose from "mongoose";

const URL_REGEX = /^https?:\/\/(www\.)?[\w\-._~:/?#[\]@!$&'()*+,;=%]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_AVATAR =
  "https://practicum-content.s3.us-west-1.amazonaws.com/resources/moved_avatar_1604080799.jpg";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: "Jacques Cousteau",
  },
  about: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: "Explorador",
  },
  avatar: {
    type: String,
    default: DEFAULT_AVATAR,
    validate: {
      validator: (value: string) => URL_REGEX.test(value),
      message: "Invalid avatar URL",
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: (value: string) => EMAIL_REGEX.test(value),
      message: "Invalid email",
    },
  },
  // Only the bcrypt hash is stored here, never the plain password.
  // select: false keeps it out of every query unless we ask for it.
  password: {
    type: String,
    required: true,
    select: false,
  },
});

const User = mongoose.model("User", userSchema);
export default User;