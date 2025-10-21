import { getListings, createListing } from '../models/listingModel.js';

export const listListings = async (req,res) => {
  try { 
    const listings = await getListings();
    res.json(listings);
  } catch(err){ 
    console.error(err); 
    res.status(500).json({error:'Server error'});
  }
};

export const addListing = async (req,res) => {
  try {
    const {user_id,product_name,quantity,unit,price,image_url} = req.body;
    const listing = await createListing(user_id,product_name,quantity,unit,price,image_url);
    res.json(listing);
  } catch(err){
    console.error(err);
    res.status(500).json({error:'Create listing failed'});
  }
};
