import { Router } from "express";
import { createOrUpdate, getUserByEmail, getUserById, signUp } from "./user.service.js";

const router = Router();

router.post("/signup", async (req, res) => {
  const user = await signUp(req.body);
  if (!user) {
    return res.json({ message: "Email already exists." });
  }
  res.json({ message: "User added successfully." });
});

router.put("/:id", async (req, res) => {
  const user = await createOrUpdate(req.params.id, req.body);
  res.json({ message: "user created or updated succussfully" });
});

router.get("/by-email", async (req, res) => {
  const { email } = req.query;
  const user = await getUserByEmail(email);
  if (user) {
    res.json({ user });
  } else {
    res.json({ message: "no user found" });
  }
});

router.get("/by-id/:id", async (req, res) => {
  const { id } = req.params;
  const user = await getUserById(id);
  if (user) {
    res.json({ user });
  } else {
    res.json({ message: "no user found" });
  }
});
export default router;
