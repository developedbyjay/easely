import { Request, RequestHandler, Response } from "express";
import { MerchantDto } from "@autostore/shared-types";
import { MerchantModel } from "@models/merchant.model";

import { generateTokens } from "@utils/jwt";
import { catchAsync } from "@utils/app.error";

const register: RequestHandler = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { name, email, password } = req.body as Pick<
      MerchantDto,
      "name" | "email" | "password"
    >;

    const merchant = await MerchantModel.create({ name, email, password });

    const { accessToken } = await generateTokens(merchant._id, res);

    res.status(201).json({
      status: "success",
      data: { ...merchant.toObject(), password: undefined },
      accessToken,
    });
  },
);

export { register };
