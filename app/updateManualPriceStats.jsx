import 'dotenv/config';
import { connectToDB } from "@/lib/scraper/mongoose"
import Product from "@/lib/models/product.model";

// <<< EDIT THIS ONLY >>>
const TARGET_ID = '6883d3179a10913dd6ed95d3'; // the Mongo _id you want to update
const NEW_VALUES = { lowestPrice: 225.00, highestPrice: 340.00, averagePrice: 282.00 };
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

// Scans the DB, prints every _id, and updates ONLY the doc whose _id === TARGET_ID
export async function updateBioProductsInDB() {
  try {
    console.log('Connecting to the database...');
    await connectToDB();
    console.log('Database connection established.');

    // Get only what we need to scan: _id and your custom id (for logging)
    const cursor = Product.find({}, { _id: 1, id: 1 }).cursor();

    let total = 0;
    let updated = false;

    for await (const doc of cursor) {
      const idStr = doc._id.toString();
      console.log(`_id: ObjectId('${idStr}')`);
      total++;

      if (idStr === TARGET_ID) {
        const $set = {
          ...('lowestPrice' in NEW_VALUES ? { lowestPrice: Number(NEW_VALUES.lowestPrice) } : {}),
          ...('highestPrice' in NEW_VALUES ? { highestPrice: Number(NEW_VALUES.highestPrice) } : {}),
          ...('averagePrice' in NEW_VALUES ? { averagePrice: Number(NEW_VALUES.averagePrice) } : {}),
          updatedAt: new Date(),
        };

        await Product.updateOne({ _id: doc._id }, { $set }, { upsert: false });
        console.log(`✅ Updated _id ${idStr}${doc.id ? ` (custom id: ${doc.id})` : ''}`);
        updated = true;
      }
    }

    console.log(`Total scanned: ${total}`);
    if (!updated) console.log(`(No match for TARGET_ID ${TARGET_ID})`);
  } catch (error) {
    console.error('Error:', error?.message || error);
  }
}

// auto-run
(async () => {
    await updateBioProductsInDB();
    process.exit(0);
  })().catch(err => { console.error(err); process.exit(1); });