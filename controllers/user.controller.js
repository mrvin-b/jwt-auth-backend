import { getUsersService } from "../services/user.service.js";

export async function getUsers(req, res) {
  try {
    const users = await getUsersService();

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}