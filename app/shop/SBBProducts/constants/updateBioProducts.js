// constants/updateBioProducts.ts
import mongoose from 'mongoose';
import { Product } from '../models/product'; // adjust as needed
import { bioProducts } from './index.js'; // adjust path if different
import fs from 'fs';
import path from 'path';

async function main() {
  const dbUri = process.env.MONGODB_URI;
  if (!dbUri) {
    console.error('❌ MONGODB_URI is not set');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);


  const productsFromDB = await Product.find({}, '_id url').lean();

  const updated = bioProducts.map((item) => {
    const match = productsFromDB.find(
      (dbProd) => dbProd._id.toString() === item.id?.toString()
    );
    return match ? { ...item, url: match.url } : item;
  });

  // Build valid JS file content
  const fileContent = `export const bioProducts = ${JSON.stringify(updated, null, 2)};\n`;

  // Overwrite the same file
  const filePath = path.resolve('./constants/index.js'); // adjust if needed
  fs.writeFileSync(filePath, fileContent);

  console.log(`✅ Successfully updated ${filePath}`);
  mongoose.disconnect();
}

main();