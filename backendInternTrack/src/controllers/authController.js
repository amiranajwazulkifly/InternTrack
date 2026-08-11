import {
  registerStudent,
  registerCompany,
  registerCoordinator,
  loginUser,
} from "../services/authService.js";
import {
  studentRegistrationSchema,
  companyRegistrationSchema,
  coordinatorRegistrationSchema,
  loginSchema,
} from "../utils/validation.js";

import { generateToken } from "../utils/jwt.js";

export const registerStudentController = async (req, res) => {
  try {
    const validatedData = studentRegistrationSchema.parse(req.body);

    const result = await registerStudent(validatedData);

    const token = generateToken(result.user);

    res.status(201).json({
      success: true,
      message: "Student registered successfully",
      data: {
        user: result.user,
        student: result.student,
        token,
      },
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

export const loginController = async (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const user = await loginUser(validatedData.email, validatedData.password);

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user,
        token,
      },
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

export const getMeController = async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: req.user,
    },
  });
};

export const registerCompanyController = async (req, res) => {
  try {
    const validatedData = companyRegistrationSchema.parse(req.body);

    const result = await registerCompany(validatedData);

    res.status(201).json({
      success: true,
      message: "Company registered and awaiting administrator approval",
      data: {
        user: result.user,
        company: result.company,
      },
    });
  } catch (error) {
    console.error("Company registration error:", error);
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

export const registerCoordinatorController = async (req, res) => {
  try {
    const validatedData = coordinatorRegistrationSchema.parse(req.body);

    const result = await registerCoordinator(validatedData);

    const token = generateToken(result.user);

    res.status(201).json({
      success: true,
      message: "Coordinator registered successfully",
      data: {
        user: result.user,
        coordinator: result.coordinator,
        token,
      },
    });
  } catch (error) {
    console.error("Coordinator registration error:", error);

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
