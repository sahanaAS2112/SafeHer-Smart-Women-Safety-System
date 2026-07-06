import Sos from "../models/Sos.js";

// 🚨 SOS SAVE ONLY (NO TWILIO)
export const createSos = async (req, res) => {
  try {
    const { lat, lng } = req.body;

    // Validation
    if (!lat || !lng) {
      return res.status(400).json({
        message: "Location missing",
      });
    }

    // Save to MongoDB
    const sos = await Sos.create({
      lat,
      lng,
      status: "DANGER",
    });

    console.log("🚨 SOS SAVED:", sos);

    res.status(200).json({
      success: true,
      message: "SOS Sent Successfully",
      sos,
    });
  } catch (err) {
    console.log("SOS ERROR:", err.message);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};