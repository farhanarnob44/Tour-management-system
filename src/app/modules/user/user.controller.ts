import { NextFunction, Request, Response } from "express";
import { User } from "./user.model";
import httpStatus from "http-status-codes";
import { UserServices } from "./user.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";



  const createUser = catchAsync (async(req: Request, res: Response, next: NextFunction) => {
        const user = await UserServices.createUser(req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "user created successfully",
      data: user,
    })
  })


// get all users 


const getAllUsers = catchAsync(async(req: Request, res: Response, next: NextFunction)=> {
    
    const result = await UserServices.getAllUSers();

      sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "All users retrieved created successfully",
      data: result.data,
      meta: result.meta
    })
})

export const UserControllers = {
  createUser,
  getAllUsers,
};
