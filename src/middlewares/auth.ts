import { Request, Response, NextFunction } from "express";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  // Decode credentials
  const base64Credentials = authHeader.split(" ")[1];
  const username = Buffer.from(base64Credentials, "base64").toString("utf-8");

  if (username === "user") {
    next();
  } else {
    res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }
};
