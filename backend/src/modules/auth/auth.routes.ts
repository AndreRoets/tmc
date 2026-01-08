import { registerUser, loginUser, getProfile } from "./auth.controller.js";

export default async function authRoutes(server) {
  server.post("/register", registerUser);
  server.post("/login", loginUser);

  // ? Add this
  server.get("/profile", getProfile);
}
