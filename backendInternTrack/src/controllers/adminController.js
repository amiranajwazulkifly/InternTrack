import {
  getAllUsers,
  getUserById,
  updateUserStatus,
  getAllStudents,
  getAllCompanies,
  getAllCoordinators,
  getAdminStats,
} from "../services/adminService.js";

import { userStatusSchema } from "../utils/validation.js";

export const getAllUsersController = async (req, res) => {
  try {
    const users = await getAllUsers(req.query);

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Get users error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getUserByIdController = async (req, res) => {
  try {
    const user = await getUserById(req.params.id);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server error",
    });
  }
};

export const updateUserStatusController = async (req, res) => {
  try {
    const validatedData = userStatusSchema.parse(req.body);

    const user = await updateUserStatus(
      req.user.id,
      req.params.id,
      validatedData.status,
    );

    res.status(200).json({
      success: true,
      message: "User status updated successfully",
      data: user,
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

export const getAllStudentsController = async (req, res) => {
  try {
    const students = await getAllStudents();

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAllCompaniesController = async (req, res) => {
  try {
    const companies = await getAllCompanies();

    res.status(200).json({
      success: true,
      count: companies.length,
      data: companies,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAllCoordinatorsController = async (req, res) => {
  try {
    const coordinators = await getAllCoordinators();

    res.status(200).json({
      success: true,
      count: coordinators.length,
      data: coordinators,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAdminStatsController = async (req, res) => {
  try {
    const stats = await getAdminStats();

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("Admin stats error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
