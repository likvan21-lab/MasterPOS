const mongoose = require("mongoose");

const counterSchema = new mongoose.Schema(
  {
    _id: {
      type: String, //INV-0000, PUR-0000
      required: true,
    },
    sequence_value: {
      type: Number,
      required: true,
      default: 0, //1
      validate: {
        validator: Number.isInteger,
        message: "{VALUE} is not an integer",
      },
    },
  },
  {
    timestamps: true,
  },
);

const Counter = mongoose.model("Counter", counterSchema);

module.exports = Counter;
