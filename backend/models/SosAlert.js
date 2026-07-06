import mongoose from "mongoose";

const sosSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },

    location: {
      lat: Number,
      lng: Number,
    },

    time: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Sos", sosSchema);