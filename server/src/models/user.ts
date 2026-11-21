import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 30 },
  about: { type: String, required: true, minlength: 2, maxlength: 30 },
  avatar: {
    type: String,
    required: true,
    validate: {
      validator: (value: string) =>
        /^https?:\/\/(www\.)?[\w\-._~:/?#[\]@!$&'()*+,;=%]+$/.test(value),
      message: "Invalid avatar URL",
    },
  },
});

const User = mongoose.model("User", userSchema);
export default User;
