import { Bus } from "../models/bus.models.js";

/**
 * @desc    Get all buses filtered by from/to
 * @route   GET /api/buses
 * @query   ?from=CityA&to=CityB
 * @access  Public
 */
export const getFilteredBuses = async (req, res) => {
  try {
    const { from, to } = req.body;

    // Check if both parameters are provided
    if (!from || !to) {
      return res.status(400).json({
        success: false,
        message: "Both 'from' and 'to' parameters are required.",
      });
    }

    // Perform a case-insensitive search
    const buses = await Bus.find({
      from: { $regex: new RegExp(from, "i") },
      to: { $regex: new RegExp(to, "i") },
    }).populate("operator", "name email");

    // If no buses found
    if (buses.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No buses found for the specified route.",
      });
    }

    res.status(200).json({
      success: true,
      count: buses.length,
      data: buses,
    });
  } catch (error) {
    console.error("Error fetching buses:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching buses.",
    });
  }
};
