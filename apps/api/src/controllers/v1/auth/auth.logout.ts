import { Request, RequestHandler, Response } from "express";
import { catchAsync } from "@utils/async-handler";

export const logout: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    res.clearCookie("accessToken");
    res.status(204).send();
  },
);
