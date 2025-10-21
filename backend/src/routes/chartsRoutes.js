// routes/chartsRoutes.js
import express from 'express';
import * as chartsController from '../controllers/chartsController.js';

const router = express.Router();

// Get stats for a specific user
router.get('/user/:userId', chartsController.getUserProductStats);

// Get stats for all users
router.get('/users', chartsController.getAllUsersStats);

export default router;
