import { Router } from "express";
import CourseController from "../controllers/course.controller.js";

const router = Router();
router.post("/", CourseController.create);
router.get("/", CourseController.getAll);
router.get("/:id", CourseController.getById);
router.patch("/:id", CourseController.update);
router.delete("/:id", CourseController.delete);

export default router;
