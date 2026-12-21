import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import AccountUser from "../models/account-user.model";
import AccountCompany from "../models/account-company.model";

export const check = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      res.json({
        code: "error",
        message: "Không lấy được token!",
      });
      return;
    }

    const decoded = jwt.verify(
      token,
      `${process.env.JWT_SECRET}`,
    ) as jwt.JwtPayload;
    const { id, type } = decoded;

    if (type == "user") {
      const existAccount = await AccountUser.findOne({
        _id: id,
      });

      if (!existAccount) {
        res.clearCookie("token");
        res.json({
          code: "error",
          message: "Token không hợp lệ!",
        });
        return;
      }

      const info = {
        type: type,
        id: existAccount.id,
        fullName: existAccount.fullName,
      };

      res.json({
        code: "success",
        message: "Thành công!",
        info: info,
      });
    } else if (type == "company") {
      const existAccount = await AccountCompany.findOne({
        _id: id,
      });

      if (!existAccount) {
        res.clearCookie("token");
        res.json({
          code: "error",
          message: "Token không hợp lệ!",
        });
        return;
      }

      const info = {
        type: type,
        id: existAccount.id,
        fullName: existAccount.companyName,
      };

      res.json({
        code: "success",
        message: "Thành công!",
        info: info,
      });
    } else {
      res.json({
        code: "error",
        message: "Kiểu tài khoản không hợp lệ!",
      });
      return;
    }
  } catch (error) {
    res.clearCookie("token");
    res.json({
      code: "error",
      message: "Token sai định dạng!",
    });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("token");
    res.json({
      code: "success",
      message: "Đã đăng xuất!",
    });
  } catch (error) {
    console.log(error);
    res.json({
      code: "error",
      message: "Đăng xuất thất bại!",
    });
  }
};
