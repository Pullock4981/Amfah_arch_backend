import express from "express";
import {
  createBlog,
  getBlogs,
  getBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// Public routes
router.get("/", getBlogs);
router.get("/:id", getBlog);

// Admin routes
router.post("/", authMiddleware(["admin"]), createBlog);
router.put("/:id", authMiddleware(["admin"]), updateBlog);
router.delete("/:id", authMiddleware(["admin"]), deleteBlog);

export default router;
