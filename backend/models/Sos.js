import mongoose from "mongoose";

const sosSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
    },

    lat: {
      type: Number,
      required: true,
    },

    lng: {
      type: Number,
      required: true,
    },

    address: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["DANGER", "RESOLVED"],
      default: "DANGER",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Sos", sosSchema);