import express from 'express';
import getRouterController from '../controller/getRouterController.js';

const router = express.Router();

router.get('/', getRouterController.rootRouter); // Index Router
router.get('/about', getRouterController.aboutRouter); // About Router

export default router;