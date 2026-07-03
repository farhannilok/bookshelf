import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { HttpException } from "@/exceptions/http.exception";

import DbException from "@/exceptions/db.exception";

export function errorMiddleware(
  err: HttpException | ZodError | Error | DbException,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // for HttpException provided status code ranging from 4xx-5xx
  // for ZodError 400 Bad Request
  // Default 500
  const statusCode = getStatusCode(err);
  const message = err.message ?? "Something Went Wrong";

  // Delegate to express default error handler if error encounterd during sending response to client
  if (res.headersSent) {
    next(err);
  }

  // Standardizes database exception responses for the frontend.
  if (err instanceof DbException) {
    res.status(statusCode).json({
      message: err.message,
      state: err.severity,
      status: err.code,
      scope: "DB",
      table: err.table,
      operation: err.operation,
      method: req.method,
    });
  }
  // Customized Zod validation errors ensure a uniform API error structure
  if (err instanceof ZodError) {
    const errors = err.issues.map((iss) => ({
      field: iss.path.join(""),
      message: iss.message,
    }));

    res.status(statusCode).json({
      message: "Validation Failed: Incorrect Input",
      errors,
      state: "error",
      status: statusCode,
      scope: "SERVER",
      method: req.method,
    });
  }

  res.status(statusCode).json({
    message,
    state: "error",
    status: statusCode,
    errors: [],
    scope: "SERVER",
    method: req.method,
  });
}

function getStatusCode(err: HttpException | ZodError | Error | DbException) {
  if (err instanceof HttpException) {
    return err.status;
  }
  if (err instanceof ZodError) {
    return 400;
  }

  return 500;
}
