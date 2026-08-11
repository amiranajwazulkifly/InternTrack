import {
  getPendingPlacements,
  createPlacement,
  getMyPlacement,
} from "../services/placementService.js";

import { placementSchema } from "../utils/validation.js";

export const getPendingPlacementsController = async (req, res) => {
  try {
    const placements = await getPendingPlacements();

    res.status(200).json({
      success: true,
      count: placements.length,
      data: placements,
    });
  } catch (error) {
    console.error("Get pending placements error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const createPlacementController = async (req, res) => {
  try {
    const validatedData = placementSchema.parse(req.body);

    const placement = await createPlacement(req.user.id, validatedData);

    res.status(201).json({
      success: true,
      message: "Placement approved successfully",
      data: placement,
    });
  } catch (error) {
    console.error("Create placement error:", error);

    if (error.name === "ZodError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.issues,
      });
    }

    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server error",
    });
  }
};

export const getMyPlacementController = async (req, res) => {
  try {
    const placement = await getMyPlacement(req.user.id);

    res.status(200).json({
      success: true,
      data: placement,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server error",
    });
  }
};
