import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { ZodError } from 'zod';
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';
import { MulterError } from 'multer';
import { Error as MongooseError } from 'mongoose';
import ApiError from '../../errors/ApiErrors';
import handleZodError from '../../errors/handleZodError';
import handleValidationError from '../../errors/handleValidationError';
import { IGenericErrorMessage } from '../../interfaces/error';
import config from '../../config';

const GlobalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  let statusCode: number = httpStatus.INTERNAL_SERVER_ERROR;
  let message: string = 'Something went wrong!';
  let errorMessages: IGenericErrorMessage[] = [];

  if (error instanceof ZodError) {
    const simplifiedError = handleZodError(error);
    statusCode = simplifiedError.statusCode;
    message = simplifiedError.message;
    errorMessages = simplifiedError.errorMessages;
  } else if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    errorMessages = error.message ? [{ path: '', message: error.message }] : [];
  } else if (error instanceof TokenExpiredError) {
    statusCode = httpStatus.UNAUTHORIZED;
    message = 'Unauthorized request. Please log in again.';
    errorMessages = [{ path: '', message }];
  } else if (error instanceof JsonWebTokenError) {
    statusCode = httpStatus.UNAUTHORIZED;
    message = 'Invalid token';
    errorMessages = [{ path: '', message }];
  } else if (error instanceof MulterError) {
    statusCode = httpStatus.BAD_REQUEST;
    if (error.code === 'LIMIT_FILE_SIZE') {
      message = 'File is too large. Max size allowed is 10MB.';
    } else {
      message = 'File upload error.';
    }
    errorMessages = [{ path: '', message }];
  } else if (error instanceof MongooseError.ValidationError) {
    const simplifiedError = handleValidationError(error);
    statusCode = simplifiedError.statusCode;
    message = simplifiedError.message;
    errorMessages = simplifiedError.errorMessages;
  } else if (error?.name === 'CastError') {
    statusCode = httpStatus.BAD_REQUEST;
    message = `Invalid value for ${error.path || 'field'}`;
    errorMessages = [{ path: error.path || '', message }];
  } else if (error?.code === 11000) {
    statusCode = httpStatus.CONFLICT;
    message = 'A record with these details already exists.';
    errorMessages = [{ path: '', message }];
  } else if (error instanceof SyntaxError && 'body' in error) {
    statusCode = httpStatus.BAD_REQUEST;
    message = 'Invalid JSON in the request body.';
    errorMessages = [{ path: '', message }];
  } else if (error instanceof Error) {
    // Do not leak internal error details in production.
    message =
      config.env === 'production'
        ? 'Something went wrong!'
        : error.message || message;
    errorMessages = [{ path: '', message }];
  } else {
    errorMessages = [{ path: '', message }];
  }

  const isProduction = config.env === 'production';

  res.status(statusCode).json({
    success: false,
    message,
    errorMessages,
    ...(isProduction ? {} : { err: error, stack: error?.stack }),
  });
};

export default GlobalErrorHandler;
