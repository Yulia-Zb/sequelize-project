import { Router } from "express";
import studentRoutes from "./student.routes.js";
import locationRoutes from "./location.routes.js";
import courseRoutes from "./course.routes.js";
import registrationRoutes from "./registration.routes.js";

const router = Router();

router.use("/students", studentRoutes);
router.use("/locations", locationRoutes);
router.use("/courses", courseRoutes);
router.use("/registrations", registrationRoutes);

export default router;
