import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export function generateToken(userId: number, username: string) {
  const result = jwt.sign({ id: userId, username }, JWT_SECRET as string, {
    expiresIn: "1h",
  });

  return result;
}

export function verifyToken(token: string) {
  try {
    const result = jwt.verify(token, JWT_SECRET as string);
    console.log("VERIFIED TOKEN", result);
    return result;
  } catch (err) {
    console.log("Erro na verificacao do token: ", err);
  }
}
