import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import merchantsRouter from "./merchants.js";
import promotionsRouter from "./promotions.js";
import adminRouter from "./admin.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(merchantsRouter);
router.use(promotionsRouter);
router.use(adminRouter);

export default router;
