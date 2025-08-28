import { NextFunction, Request, Response } from "express"




export const globalErrorHandeler = ((err : any , req: Request, res: Response, next: NextFunction) => {

    const statusCode = 500
    const message = `something went wrong ${err.message}`

    res.status(500).json({
        success: false,
        message: ` Something went weong ${err.message} from global error`,
        err
    })
})