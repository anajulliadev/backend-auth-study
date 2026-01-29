import express from "express";
import { db } from "./db";
import "dotenv/config";
import {
  loginController,
  pingController,
  registerController,
  usersController,
} from "./controllers/user-controler";
import { authMiddleware } from "./middleware/auth-middleware";

const app = express();
app.use(express.json());

app.get("/ping", pingController);
app.post("/register", registerController);
app.get("/users", authMiddleware.private, usersController);
app.post("/login", loginController);
app.listen(process.env.PORT);

console.log(`Server running on port http://localhost:${process.env.PORT}`);
