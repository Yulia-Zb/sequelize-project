import { Router } from "express";
import StudentController from "../controllers/student.controller.js";

const router = Router();

router.post("/", StudentController.create);
router.get("/", StudentController.getAll);
router.get("/:id", StudentController.getById);
router.patch("/:id", StudentController.update);
router.delete("/:id", StudentController.delete);

export default router;
