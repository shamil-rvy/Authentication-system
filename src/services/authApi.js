// Set up Axios requests for the local JSON Server.
import axios from "axios";
const api = axios.create({ baseURL: "http://localhost:3001/api" });
// Look up, create, and update user records.
export const findUserByEmail = async (email) =>
  (await api.get("/users", { params: { email } })).data[0] ?? null;
export const findUserByUsername = async (username) =>
  (await api.get("/users", { params: { username } })).data[0] ?? null;
export const createUser = async (user) => (await api.post("/users", user)).data;
export const getUserById = async (id) => (await api.get(`/users/${id}`)).data;
export const updateUser = async (id, changes) =>
  (await api.patch(`/users/${id}`, changes)).data;
