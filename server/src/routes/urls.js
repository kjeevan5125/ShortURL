import { Router } from "express";
import auth from "../middleware/auth.js";
import { createUrl, getMyUrls, deleteUrl } from "../controllers/urlController.js";

const router = Router();
router.use(auth);
router.get("/", getMyUrls);
router.post("/", createUrl);
router.delete("/:id", deleteUrl);

export default router;
