import { createUser, listUsers, loginUserModel } from "../models/user-model";

export async function register(username: string, password: string) {
  if (!username || !password) throw new Error("campos faltantes");

  return createUser(username, password);
}

export async function getAllUsers() {
  return listUsers();
}

export async function loginUserService(username: string, password: string) {
  if (!username || !password) throw new Error("campos faltantes");

  const user = await loginUserModel(username);

  if (!user) throw new Error("usuario nao encontrado");

  if (user.password !== password) {
    throw new Error("credenciais invalidas");
  }

  return { id: user.id, username: user.username };
}
