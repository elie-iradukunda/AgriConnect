// controllers/chartsController.js
import * as chartsModel from '../models/chartsModel.js';

export const getUserProductStats = async (req, res) => {
  try {
    const userId = req.params.userId;
    const data = await chartsModel.getProductStats(userId);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch user product stats' });
  }
};

export const getAllUsersStats = async (req, res) => {
  try {
    const data = await chartsModel.getAllUsersStats();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch all users stats' });
  }
};
