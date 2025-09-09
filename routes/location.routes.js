import { Router } from "express";
import LocationController from "../controllers/location.controller.js";

const router = Router();

router.post("/", LocationController.create);
router.get("/", LocationController.getAll);
router.get("/:id", LocationController.getById);
router.patch("/:id", LocationController.update);
router.delete("/:id", LocationController.delete);

export default router;
