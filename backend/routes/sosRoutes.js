import express from "express";
import Sos from "../models/Sos.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// SEND SOS
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { lat, lng, phone, address } = req.body;

    const sos = await Sos.create({
      phone,
      lat,
      lng,
      address,
      status: "DANGER",
    });

    res.status(201).json({
      msg: "SOS sent successfully",
      sos,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Failed to send SOS",
      error: error.message,
    });
  }
});

// GET SOS HISTORY
router.get("/history", authMiddleware, async (req, res) => {
  try {
    const history = await Sos.find().sort({
      createdAt: -1,
    });

    res.json(history);
  } catch (error) {
    res.status(500).json({
      msg: "Failed to fetch history",
      error: error.message,
    });
  }
});

// MARK AS RESOLVED
router.put("/resolve/:id", authMiddleware, async (req, res) => {
  try {
    const sos = await Sos.findByIdAndUpdate(
      req.params.id,
      {
        status: "RESOLVED",
      },
      {
        new: true,
      }
    );

    res.json({
      msg: "SOS marked as resolved",
      sos,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Failed to update status",
      error: error.message,
    });
  }
});

export default router;