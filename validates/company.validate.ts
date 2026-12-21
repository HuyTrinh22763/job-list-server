import { NextFunction, Request, Response } from "express";
import Joi from "joi";

export const registerPost = (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  const schema = Joi.object({
    companyName: Joi.string()
      .required()
      .min(1)
      .max(200)
      .messages({
        "string.empty": "Vui lòng nhập tên công ty!",
        "string.min": "Tên công ty phải có ít nhất 1 ký tự!",
        "string.max": "Tên công ty không được vượt quá 200 ký tự!",
      }),
    email: Joi.string()
      .required()
      .email()
      .messages({
        "string.empty": "Vui lòng nhập email của bạn!",
        "string.email": "Email không đúng định dạng!",
      }),
    password: Joi.string()
      .required()
      .min(8)
      .custom((value, helpers) => {
        if (!/[A-Z]/.test(value)) {
          return helpers.error('pass.upper');
        }
        if (!/[a-z]/.test(value)) {
          return helpers.error('pass.lower');
        }
        if (!/\d/.test(value)) {
          return helpers.error('pass.number');
        }
        if (!/[^a-zA-Z0-9\s]/.test(value)) {
          return helpers.error('pass.special');
        }
        return value;
      })
      .messages({
        "string.empty": "Vui lòng nhập mật khẩu của bạn!",
        "string.min": "Mật khẩu phải có ít nhất 8 ký tự!",
        "pass.upper": "Mật khẩu phải có ít nhất một chữ cái viết hoa!",
        "pass.lower": "Mật khẩu phải có ít nhất một chữ cái viết thường!",
        "pass.number": "Mật khẩu phải có ít nhất một chữ số!",
        "pass.special": "Mật khẩu phải có ít nhất một ký tự đặc biệt!",
      }),
  });

  const { error } = schema.validate(req.body);

  if(error) {
    const errorMessage = error.details[0].message;
    res.json({
      code: "error",
      message: errorMessage
    })
    return;
  }

  next();
}

export const loginPost = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    email: Joi.string().required().email().messages({
      "string.empty": "Vui lòng nhập email của bạn!",
      "string.email": "Email không đúng định dạng!",
    }),
    password: Joi.string().required().messages({
      "string.empty": "Vui lòng nhập mật khẩu của bạn!",
    }),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    const errorMessage = error.details[0].message;
    res.json({
      code: "error",
      message: errorMessage,
    });
    return;
  }

  next();
};