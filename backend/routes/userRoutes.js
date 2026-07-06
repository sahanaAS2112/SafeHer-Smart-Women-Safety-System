import express from "express";

const router = express.Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("API WORKING 🚀");
});

export default router;