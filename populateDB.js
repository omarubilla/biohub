import { writeBioProductsToDB } from "./WriteProductsToDB";

async function main() {
    console.log("Starting to populate the database...");
    await writeBioProductsToDB();
    console.log("Database population complete!");
}

// Run the function
main().catch((error) => {
    console.error("An error occurred:", error.message);
    process.exit(1); // Exit the process with an error code
});