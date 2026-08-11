import {
  getStudentProfile,
  updateStudentProfile,
} from "../services/studentService.js";

import { studentProfileSchema } from "../utils/validation.js";

export const getMyStudentProfile = async (req, res) => {
  try {
    const profile = await getStudentProfile(req.user.id);

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server error",
    });
  }
};

export const updateMyStudentProfile = async (req, res) => {
  try {
    const validatedData = studentProfileSchema.parse(req.body);

    const profile = await updateStudentProfile(req.user.id, validatedData);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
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
