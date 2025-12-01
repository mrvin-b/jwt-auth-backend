import { findAllUsers } from "../models/user.model.js";

export async function getUsersService() {
  return await findAllUsers();
}