import express from 'express';
import { getAllListings, getListingById, createListing } from '../models/listingModel.js';

const router = express.Router();

// Get all listings
router.get('/', async (req, res) => {
  try {
    const listings = await getAllListings();
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
});

// ✅ Get a single listing by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const listing = await getListingById(id);
    if (!listing) return res.status(404).json({ error: `Listing ${id} not found` });
    res.json(listing);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch listing' });
  }
});

// Create a new listing
router.post('/', async (req, res) => {
  try {
    const listing = await createListing(req.body);
    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create listing' });
  }
});

export default router;
