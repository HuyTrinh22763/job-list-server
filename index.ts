import express, { Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import routes from "./routes/index.route";
import { connectDB } from "./configs/database.config";
import cookieParser from "cookie-parser";

const app = express();
const port = 4000;

// Kết nối CSDL
connectDB();

// Cấu hình CORS
app.use(
  cors({
    origin: process.env.DOMAIN_FE,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // Cho phép gửi cookie đi từ backend ra session
  }),
);

// Sử dụng cookieParser để lấy được các biến trong cookie
app.use(cookieParser());

app.use(express.json());
app.use("/", routes);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Website đang chạy trên cổng ${port}`);
});
