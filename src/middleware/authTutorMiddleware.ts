import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export const authTutorMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    console.log("Cookies:", req.cookies);

    const token = req.cookies?.token;

    console.log("Token:", token);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as any;

    console.log("Decoded User:", decoded);

    // attach user to request
    req.user = decoded;


    // role check
    if (decoded.role !== "tutor") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Tutors only.",
      });
    }

    next();
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
};