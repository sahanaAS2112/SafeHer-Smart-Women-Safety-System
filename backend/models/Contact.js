import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  phone: String,
  name: String,
  userPhone: String,
});

export default mongoose.model("Contact", contactSchema);