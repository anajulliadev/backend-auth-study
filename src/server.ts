import express from "express";
import { db } from "./db";
import "dotenv/config";
import {
  pingController,
  registerController,
  usersController,
} from "./controllers/user-controler";

const app = express();
app.use(express.json());

app.get("/ping", pingController);
app.post("/register", registerController);
app.get("/users", usersController);

app.listen(process.env.PORT);

console.log(`Server running on port http://localhost:${process.env.PORT}`);
