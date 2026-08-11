import {
  getCompanyProfile,
  updateCompanyProfile,
} from "../services/companyService.js";

import { companyProfileSchema } from "../utils/validation.js";

export const getMyCompanyProfile = async (req, res) => {
  try {
    const profile = await getCompanyProfile(req.user.id);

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

export const updateMyCompanyProfile = async (req, res) => {
  try {
    const validatedData = companyProfileSchema.parse(req.body);

    const profile = await updateCompanyProfile(req.user.id, validatedData);

    res.status(200).json({
      success: true,
      message: "Company profile updated successfully",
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
