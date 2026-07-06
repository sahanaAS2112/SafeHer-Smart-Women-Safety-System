import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Existing Root Route
app.get("/", (req, res) => {
  res.send("SafeHer Backend Running 🚀");
});

// ==========================================
// SOS MONGOOSE SCHEMA & MODEL
// ==========================================
const SOSSchema = new mongoose.Schema({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  isLiveUpdate: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now }
});

const SOS = mongoose.model('SOS', SOSSchema);

// ==========================================
// SOS DYNAMIC POST ENDPOINT
// (Matches: http://localhost:5000/api/auth/sos)
// ==========================================
app.post('/api/auth/sos', async (req, res) => {
  try {
    const { lat, lng, isLiveUpdate, timestamp } = req.body;

    // Check if coordinates exist
    if (lat === undefined || lng === undefined) {
      return res.status(400).json({ 
        success: false, 
        message: 'Coordinates mapping failure. Lat/Lng missing!' 
      });
    }

    // Creating record instance
    const newSOSAlert = new SOS({
      lat,
      lng,
      isLiveUpdate: isLiveUpdate || false,
      timestamp: timestamp || new Date()
    });

    // Saving straight into MongoDB Compass
    await newSOSAlert.save();
    console.log(`🚨 SOS Alert Saved: Lat ${lat}, Lng ${lng} [Live Stream: ${isLiveUpdate || false}]`);

    return res.status(200).json({ 
      success: true, 
      message: 'SOS Data Logged Successfully' 
    });

  } catch (error) {
    console.error('Server error handling SOS data:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Internal Server Error' 
    });
  }
});

// Existing Auth Routes Layer
app.use("/api/auth", authRoutes);

// MongoDB Compass Connection Matrix
mongoose.connect("mongodb://127.0.0.1:27017/safeher")
  .then(() => console.log("MongoDB Compass Connected Successfully...✓"))
  .catch((err) => console.error("Database Connection Error:", err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});