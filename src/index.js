import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './db/database.js'

dotenv.config();
const PORT = process.env.PORT || 3000;

connectDB()
  .then(()=>{
    app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
    console.log("✅ Database connected successfully");
  })
  .catch((err)=>{
    console.error("❌ Database connection failed", err);
    process.exit(1);
  });