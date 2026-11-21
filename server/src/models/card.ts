import mongoose from "mongoose";

const cardSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 30 },
  link: {
    type: String,
    required: true,
    validate: {
      validator: (value: string) =>
        /^https?:\/\/(www\.)?[\w\-._~:/?#[\]@!$&'()*+,;=%]+$/.test(value),
      message: "Invalid image URL",
    },
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  likes: {
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    default: [],
  },
  createdAt: { type: Date, default: Date.now },
});

const Card = mongoose.model("Card", cardSchema);
export default Card;
