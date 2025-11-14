import { Router } from "express";
import weatherRoutes from "./weatherRoutes";

const router = Router();

// set routes
router.use("/weather", weatherRoutes);

export default router;
