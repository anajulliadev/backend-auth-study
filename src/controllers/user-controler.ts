import { Request, Response } from "express";
import {
  getAllUsers,
  loginUserService,
  register,
} from "../services/user-service";
import { error } from "node:console";
import { generateToken } from "../services/jwt-service";

export async function registerController(req: Request, res: Response) {
  try {
    const { username, password } = req.body as {
      username: string;
      password: string;
    };
    const user = await register(username, password);
    const token = generateToken(user.id, user.username);
    res.json({ user, token });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function usersController(req: Request, res: Response) {
  const users = await getAllUsers();
  res.json(users);
}

export function pingController(req: Request, res: Response) {
  res.json({ message: "Pong served!" });
}

export async function loginController(req: Request, res: Response) {
  /* basic auth
  try {
    const { username, password } = req.body as {
      username: string;
      password: string;
    };
    const loginUser = await loginUserService(username, password);
    res.json(loginUser);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
  */

  //jwt token
  try {
    const { username, password } = req.body as {
      username: string;
      password: string;
    };
    const user = await loginUserService(username, password);
    const token = generateToken(user.id, user.username);
    res.json({ user, token });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}
