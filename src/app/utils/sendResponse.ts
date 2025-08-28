import { StatusCodes } from "http-status-codes";
import { NextFunction, Request, Response } from "express";

interface TMeta {
  total: number;
}

interface Tresponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
  meta?: TMeta;
}

export const sendResponse =<T> (res: Response, data: Tresponse<T>) => {
    res.status(data.statusCode).json({
        StatusCode : data.statusCode,
        message: data.message,
        success: data.success,
        meta: data.meta,
        data: data.data
})
};
