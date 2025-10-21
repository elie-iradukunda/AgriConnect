import { getUsers, createUser } from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const listUsers = async (req,res) => {
  try { 
    const users = await getUsers();
    res.json(users);
  } catch(err) { 
    console.error(err); 
    res.status(500).json({error:'Server error'});
  }
};

export const registerUser = async (req,res) => {
  try {
    const { name,email,password,role } = req.body;
    const hash = await bcrypt.hash(password,10);
    const user = await createUser(name,email,hash,role);
    const token = jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1d'});
    res.json({user,token});
  } catch(err) {
    console.error(err);
    res.status(500).json({error:'Registration failed'});
  }
};
