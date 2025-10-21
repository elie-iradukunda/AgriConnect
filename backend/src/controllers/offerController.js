import { createOffer, getOffersByListing } from '../models/offerModel.js';

export const addOffer = async (req,res) => {
  try {
    const {listing_id,buyer_id,price,quantity} = req.body;
    const offer = await createOffer(listing_id,buyer_id,price,quantity);
    res.json(offer);
  } catch(err){
    console.error(err);
    res.status(500).json({error:'Create offer failed'});
  }
};

export const listOffers = async (req,res) => {
  try {
    const {listing_id} = req.params;
    const offers = await getOffersByListing(listing_id);
    res.json(offers);
  } catch(err){
    console.error(err);
    res.status(500).json({error:'Get offers failed'});
  }
};
