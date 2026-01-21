import { db } from "../db";

export type User = { id: number; username: string };

export async function createUser(
  username: string,
  password: string,
): Promise<User> {
  const r = await db.query(
    "INSERT INTO registros (username, password) VALUES ($1, $2) RETURNING id, username",
    [username, password],
  );
  return r.rows[0];
}

export async function listUsers(): Promise<User[]> {
  const r = await db.query(
    "SELECT id, username FROM registros ORDER BY id DESC",
  );
  return r.rows;
}
