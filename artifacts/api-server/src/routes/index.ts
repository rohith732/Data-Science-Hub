import { Router, type IRouter } from "express";
import healthRouter from "./health";
import predictRouter from "./predict";
import insightsRouter from "./insights";

const router: IRouter = Router();

router.use(healthRouter);
router.use(predictRouter);
router.use(insightsRouter);

export default router;
