import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import AccountCompany from "../models/account-company.model";
import jwt from "jsonwebtoken";

export const registerPost = async (req: Request, res: Response) => {
  try {
    const existAccount = await AccountCompany.findOne({
      email: req.body.email,
    });

    if (existAccount) {
      res.json({
        code: "error",
        message: "Email đã tồn tại trong hệ thống!",
      });
      return;
    }

    // Mã hóa mật khẩu
    const salt = await bcrypt.genSalt(10);
    req.body.password = await bcrypt.hash(req.body.password, salt);

    const newRecord = new AccountCompany(req.body);
    await newRecord.save();

    res.json({
      code: "success",
      message: "Đã tạo tài khoản thành công!",
    });
  } catch (error) {
    console.log(error);
    res.json({
      code: "error",
      message: "Dữ liệu không hợp lệ!",
    });
  }
};

export const loginPost = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    // Kiểm tra email có tồn tại trong hệ thống không
    const existAccount = await AccountCompany.findOne({
      email: email,
    });
    if (!existAccount) {
      res.json({
        code: "error",
        message: "Email không tồn tại trong hệ thống!",
      });
      return;
    }

    // Kiểm tra mật khẩu có đúng hay không
    const isValid = await bcrypt.compare(password, `${existAccount.password}`);
    if (!isValid) {
      res.json({
        code: "error",
        message: "Mật khẩu không chính xác!",
      });
      return;
    }

    // Tạo token
    const token = jwt.sign(
      {
        id: existAccount.id,
        type: "company",
      },
      `${process.env.JWT_SECRET}`,
      {
        expiresIn: "7d",
      },
    );

    // Lưu trạng thái đăng nhập
    res.cookie("token", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000, // Thời gian hết hạn
      httpOnly: process.env.NODE_ENV == "production", // Nếu web http để là false, nếu https để là true
      sameSite: "lax", // Chill, cho phép gửi khi frontend và backend có tên miền khác nhau
    });

    res.json({
      code: "success",
      message: "Tài khoản đã đăng nhập thành công!",
    });
  } catch (error) {
    console.log(error);
    res.json({
      code: "error",
      message: "Dữ liệu không hợp lệ!",
    });
  }
};
