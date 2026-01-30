import { NextFunction, Request, Response } from "express";
import { listUsers } from "../models/user-model";
import { loginUserService } from "../services/user-service";
import { verify } from "node:crypto";
import { verifyToken } from "../services/jwt-service";

export const authMiddleware = {
  //basic auth example
  private: async (req: Request, res: Response, next: NextFunction) => {
    let success = false;

    if (req.headers.authorization) {
      let hash: string = req.headers.authorization.substring(6); // remove "Basic " com o espaco

      let decoded = Buffer.from(hash, "base64").toString(); // decode base64

      let data: string[] = decoded.split(":"); // split username and password

      if (data.length === 2) {
        const [username, password] = data;
        if (username && password) {
          const user = await loginUserService(username, password);
          success = !!user;
        }
      }
    }

    if (success) {
      next();
    } else {
      res.status(401).json({ error: "não autorizado" });
    }
  },

  //jwt auth example
  private2: (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "token não fornecido" });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({ error: "token inválido" });
    }

    (req as any).user = decoded;

    next();
  },
};
