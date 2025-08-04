import { products } from './productDetails'; // Path to your productDetails.js
import { connectToDB } from './db'; // Your database connection script
import Product from './models/Product'; // Your Mongoose Product model

export async function writeBioProductsToDB() {
    try {
        // Step 1: Connect to the database
        console.log("Connecting to the database...");
        await connectToDB();
        console.log("Database connection established.");

        // Step 2: Iterate through bioProducts and add/update them in the database
        for (const product of bioProducts) {
            const existingProduct = await Product.findOne({ id: product.id });

            // Step 3: Transform data for database storage
            const priceHistoryEntry = {
                price: parseFloat(product.newPrice),
                date: new Date().toISOString()
            };

            const productData = {
                url: `/products/${product.id}`,
                title: product.name,
                description: product.description,
                image: product.img,
                category: product.category,
                subcategory: product.subcategory,
                company: product.company,
                currentPrice: parseFloat(product.newPrice),
                prevPrice: parseFloat(product.prevPrice || product.newPrice),
                priceHistory: existingProduct
                    ? [...existingProduct.priceHistory, priceHistoryEntry]
                    : [priceHistoryEntry],
                lowestPrice: existingProduct
                    ? Math.min(...existingProduct.priceHistory.map(p => p.price), priceHistoryEntry.price)
                    : priceHistoryEntry.price,
                highestPrice: existingProduct
                    ? Math.max(...existingProduct.priceHistory.map(p => p.price), priceHistoryEntry.price)
                    : priceHistoryEntry.price,
                averagePrice: existingProduct
                    ? (existingProduct.priceHistory.reduce((sum, p) => sum + p.price, priceHistoryEntry.price) /
                        (existingProduct.priceHistory.length + 1))
                    : priceHistoryEntry.price,
                rating: product.rating || 0,
            };

            // Step 4: Insert or update product in the database
            if (existingProduct) {
                await Product.findOneAndUpdate({ id: product.id }, productData, { new: true });
                console.log(`Updated product: ${product.name}`);
            } else {
                await Product.create(productData);
                console.log(`Inserted new product: ${product.name}`);
            }
        }

        console.log("All bio products have been successfully written to the database.");
    } catch (error) {
        console.error("Error writing bio products to the database:", error.message);
    }
}