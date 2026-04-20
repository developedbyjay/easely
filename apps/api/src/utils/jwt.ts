import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { Types } from "mongoose";
import { Response } from "express";

export const generateAccessToken = (payload: {
  merchantId: Types.ObjectId;
}): string => {
  const token = jwt.sign(
    payload,
    process.env.JWT_ACCESS_SECRET as Secret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
      subject: "accessToken",
    } as SignOptions,
  );
  return token;
};

export const generateTokens = async (
  merchantId: Types.ObjectId,
  res: Response,
): Promise<{ accessToken: string }> => {
  const accessToken = generateAccessToken({ merchantId });

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 1000 * 60 * 60 * 24, // 1 day
  });

  return { accessToken };
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET as string);
};
