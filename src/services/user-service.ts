import { createUser, listUsers } from "../models/user-model";

export async function register(username: string, password: string) {
  if (!username || !password) throw new Error("missing_fields");

  return createUser(username, password);
}

export async function getAllUsers() {
  return listUsers();
}
