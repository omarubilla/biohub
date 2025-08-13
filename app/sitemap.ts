import { MetadataRoute} from "next";
import { bioProducts } from './shop/SBBProducts/constants';


function slugify(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove non-alphanumeric characters
      .trim()
      .replace(/\s+/g, '-')     // Replace spaces with dashes
  }

  const PUBLIC_BASE_URL = "https://www.southbaybiohub.com"
  
  export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const productUrls = bioProducts.map(product => ({
      url: `${PUBLIC_BASE_URL}/products/${slugify(product.name)}`
    }));
  
    return [
      { url: `${PUBLIC_BASE_URL}/about` },
      ...productUrls,
    ];
  }