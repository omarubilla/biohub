import axios from 'axios';
import * as cheerio from 'cheerio';
import { extractCurrency, extractDescription, extractPrice } from '../utils';
import dotenv from 'dotenv';

export async function scrapeAmazonProduct(url: string) {

    if(!url) return;

    const slug = url?.split("product-page/")[1] || '';

    //brightData proxy config
    const username = String(process.env.BRIGHT_DATA_USERNAME);
    const password = String(process.env.BRIGHT_DATA_PASSWORD);
    const port = 33335;
    const session_id = (1000000 * Math.random()) | 0;
    const options = {
        auth: {
            username: `${username}-session-${session_id}`,
            password, 
        },
        host: 'brd.superproxy.io',
        port,
        rejectUnauthorized: false,
    }

    try {
        //fetch product page
        const response = await axios.get(url, options);
        const $ = cheerio.load(response.data);
        console.log(response.data);

        const title = $(`#productTitle`).text().trim();
        const currentPrice = extractPrice(
            $('span[data-a-color=price] span.a-offscreen').first(),
            $('.priceToPay span.a-price-whole').first(),
            $('.a.size.base.a-color-price'),
            $('.a-button-selected .a-color-base'),
            );

            const originalPrice = extractPrice(
                $('span[data-a-strike=true] span.a-offscreen').first()
            );

        const outOfStock = $('#availability span').text().trim().toLowerCase() === 
        'currently unavailable';

        const images = $('#imgBlkFront').attr('data-a-dynamic-image') ||
        $('#landingImage').attr('data-a-dynamic-image') ||
        '{}'

        const imageUrls = Object.keys(JSON.parse(images));

        const currency = extractCurrency($('.a-price-symbol'))
        ///const discountRate = $('.savingsPercentage').text().replace(/[-%]/g, "");
        const discountRate = $('.savingsPercentage')
        .first() // Ensure only the first element is used
        .text()
        .trim()
        .replace(/[-%]/g, ""); // Remove unwanted characters

        const description = extractDescription($)

        //console.log({title, currentPrice, originalPrice, outOfStock, imageUrls, currency, discountRate})

        //construct data object with scraped info
        const data = {
            url,
            slug, 
            currency: currency || '$',
            image: imageUrls[0],
            title, 
            currentPrice,
            originalPrice,
            priceHistory: [],
            discountRate: Number (discountRate),
            category: 'category',
            reviewsCount: 0, 
            stars: 4.5,
            isOutOfStock: outOfStock,
            description: description,
            lowestPrice: Number(currentPrice) || Number(originalPrice),
            highestPrice: Number(originalPrice) || Number(currentPrice),
            averagePrice: Number(currentPrice) || Number(originalPrice),
        }

        console.log({data})
        return data;

    } catch (error: any) {
        console.error(`Error details: ${error.response?.status} - ${error.response?.data}`);

        throw new Error(`Failed to scrape product: ${error.message}`)
    }
}

export async function scrapeBioProduct(url: string) {
    if (!url) return;

    try {
        const response = await axios.get(url);
        const $ = cheerio.load(response.data);

        const title = $('.product-name h1').text().trim();
        const size = $('p.size span').text().trim();
        const price = $('.price-box .price').text().replace('$', '').trim();
        const description = $('.short-description .std').text().trim();
        const productId = $('p.product-id span').text().trim();
        const isOutOfStock = !$('p.availability').text().toLowerCase().includes('in stock');

        const currency = extractCurrency($('.a-price-symbol'))

        // Extract all image URLs from the table
        const baseUrl = "https://www.ubpbio.com";
        const images: string[] = [];
        $('table img').each((_, img) => {
            const imageUrl = $(img).attr('src');
            if (imageUrl) {
                images.push(imageUrl.startsWith('http') ? imageUrl : `${baseUrl}${imageUrl}`);
            }
        });

        // Use the first image as the primary image
        const primaryImage = images.length > 0 ? images[0] : null;

        const data = {
            url,
            currency: currency || '$',
            title,
            size,
            currentPrice: parseFloat(price),
            priceHistory: [],
            description,
            productId,
            image: primaryImage, // Primary image for display
            additionalImages: images, // Array of all image URLs
            category: 'Bio Products',
            isOutOfStock,
            lowestPrice: parseFloat(price),
            highestPrice: parseFloat(price),
            averagePrice: parseFloat(price),
        };

        console.log({ data });
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(`Axios error: ${error.response?.status} - ${error.response?.data}`);
            throw new Error(`Failed to scrape product: Axios error: ${error.message}`);
        } else if (error instanceof Error) {
            console.error(`General error: ${error.message}`);
            throw new Error(`Failed to scrape product: ${error.message}`);
        } else {
            console.error('Unknown error occurred');
            throw new Error('Failed to scrape product: An unknown error occurred');
        }
    }
}

// export async function scrapeSBBProduct(url: string) {
//   if (!url) return;

//   try {
//     const response = await axios.get(url);
//     const $ = cheerio.load(response.data);

//     // Extract the JSON-LD script tag content
//     const jsonLdScript = $('script[type="application/ld+json"]').html();
//     if (!jsonLdScript) {
//       throw new Error('No JSON-LD script found on the page');
//     }

//     // Parse the JSON-LD content
//     const jsonData = JSON.parse(jsonLdScript);

//     // Extract relevant fields
//     const title = jsonData.name || 'No title';
//     const description = jsonData.description || 'No description';
//     const image = jsonData.image?.[0]?.contentUrl || 'No image';
//     const price = jsonData.Offers?.price || '0';

//     // Return the scraped data
//     return {
//       url,
//       title,
//       currentPrice: parseFloat(price),
//       description,
//       image,
//       priceHistory: [], // Initialize priceHistory
//       lowestPrice: Number(price),
//       highestPrice: Number(price),
//       averagePrice: Number(price),
//     };
//   } catch (error) {
//     // Check if error is an AxiosError
//     if (axios.isAxiosError(error)) {
//       console.error('Axios error details:', error.response?.status, error.response?.data);
//       throw new Error(`Axios error: ${error.message}`);
//     }

//     // If error is a general Error object
//     if (error instanceof Error) {
//       console.error('General error:', error.message);
//       throw new Error(`General error: ${error.message}`);
//     }

//     // Handle unknown error types
//     console.error('Unknown error occurred');
//     throw new Error('An unknown error occurred');
//   }
// }

export async function scrapeSBBProduct(url: string) {
    if (!url) return;
  
    try {
      const response = await axios.get(url);
      const $ = cheerio.load(response.data);
  
      // JSON-LD metadata
      const jsonLdScript = $('script[type="application/ld+json"]').html();
      const jsonData = jsonLdScript ? JSON.parse(jsonLdScript) : {};
  
      const title = jsonData.name || $('h1[data-hook="product-title"]').text().trim() || 'No title';
      const image = jsonData.image?.[0]?.contentUrl || $('div[data-hook="main-media"] img').attr('src') || '';
      const price = parseFloat(jsonData.Offers?.price || $('span[data-hook="formatted-primary-price"]').text().replace(/[^0-9.]/g, '') || '0');
      const description = $('section[data-hook="description-wrapper"]').text().trim() || 'No description';
      const sku = $('[data-hook="sku"]').text().replace('SKU:', '').trim() || null;
  
      // Product Overview (under first accordion "Product Overview")
      const productOverview = $('li[data-hook="collapse-info-item"]')
        .first()
        .find('[data-hook="info-section-description"]')
        .text()
        .trim();

        const currentPrice = extractPrice(
            $('span[data-a-color=price] span.a-offscreen').first(),
            $('.priceToPay span.a-price-whole').first(),
            $('.a.size.base.a-color-price'),
            $('.a-button-selected .a-color-base'),
            );

            const originalPrice = extractPrice(
                $('span[data-a-strike=true] span.a-offscreen').first()
            );
  
      // Specification Table
      const specTable = $('li[data-hook="collapse-info-item"]').eq(1).find('table');
      const spec: any = {};
      specTable.find('tr').each((_, row) => {
        const key = $(row).find('th').text().trim().replace(':', '');
        const value = $(row).find('td').text().trim();
        if (key && value) {
          const normalizedKey = key.toLowerCase().replace(/\s+/g, '');
          spec[normalizedKey] = value;
        }
      });

      const quantity = $('th:contains("Quantity:")').next('td').text().trim();
        const purity = $('th:contains("Purity:")').next('td').text().trim();
        const substrateProperties = $('th:contains("Substrate Properties:")').next('td').text().trim();
        const storageBuffer = $('th:contains("Storage Buffer:")').next('td').text().trim();
        const solubility = $('th:contains("Solubility")').next('td').text().trim();
        const molecularWeight = $('th:contains("Molecular Weight:")')
        .next('td')
        .text()
        .trim();

      // CoA PDF link
      const coaSection = $('li[data-hook="collapse-info-item"]').eq(2).find('a');
      const coaLabel = coaSection.text().trim();
      const coaUrl = coaSection.attr('href')?.startsWith('http') ? coaSection.attr('href') : null;
  
      // References
      const references = $('li[data-hook="collapse-info-item"]').eq(3).find('p').text().trim().split(/\n\s*\n/).map(ref => ref.trim()).filter(Boolean);
  
      return {
        url,
        title,
        description,    // e.g. Catalog # + short blurb
        productOverview,           // extracted “Product Overview” HTML/text
        specification: {
            quantity,
            molecularWeight,
            purity,
            substrateProperties,
            storageBuffer,
            solubility
        },
        certificatesOfAnalysis: {
            label: coaLabel,         // e.g. “SBB-CE0022, UBE2K…”
            url: coaUrl              // the PDF link you found
        },
        citationsAndReferences: [
            "1) Komander, David …",
            "2) Middleton, Adam J.…"
        ],
        image: image || null,
        currentPrice: price,
        originalPrice: Number(price),
        priceHistory: [],
        lowestPrice: Number(price),
        highestPrice: Number(price),
        averagePrice: Number(price),
        discountRate: 0,
        category: 'category',
        reviewsCount: 0,
        stars: 4.5,
        isOutOfStock: false,
        users: []
        };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Axios error details:', error.response?.status, error.response?.data);
        throw new Error(`Axios error: ${error.message}`);
      }
      if (error instanceof Error) {
        console.error('General error:', error.message);
        throw new Error(`General error: ${error.message}`);
      }
      console.error('Unknown error occurred');
      throw new Error('An unknown error occurred');
    }
  }

