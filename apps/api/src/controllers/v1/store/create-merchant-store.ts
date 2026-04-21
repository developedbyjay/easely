import { catchAsync } from "@utils/async-handler";
import { Response, NextFunction, Request, RequestHandler } from "express";

const generateStoreWithProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
        const { prompt } = req.body as string;
        
        // create a store generation model

        
  },
);

export { generateStoreWithProduct };
