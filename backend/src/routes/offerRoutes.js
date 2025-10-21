import express from 'express';
import { addOffer, listOffers } from '../controllers/offerController.js';
const router = express.Router();

router.post('/', addOffer);
router.get('/:listing_id', listOffers);

export default router;
