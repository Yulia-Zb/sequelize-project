import { Router } from "express";
import RegistrationController from "../controllers/registration.controller.js";

const router = Router();

router.post("/", RegistrationController.create);
router.get("/", RegistrationController.getAll);
router.get("/:id", RegistrationController.getById);
router.patch("/:id", RegistrationController.update);
router.delete("/:id", RegistrationController.delete);

export default router;
