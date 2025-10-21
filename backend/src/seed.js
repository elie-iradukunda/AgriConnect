import pool from './src/config/db.js';
import bcrypt from 'bcrypt';

const seed = async ()=>{
  const password = await bcrypt.hash('123456',10);
  await pool.query(`INSERT INTO users (name,email,password_hash,role,wallet,created_at) VALUES
    ('Farmer John','john@example.com','$1','$farmer',100,NOW()),
    ('Buyer Alice','alice@example.com','$1','$buyer',200,NOW())
  `);
  console.log('✅ Seed completed');
  process.exit();
};
seed();
