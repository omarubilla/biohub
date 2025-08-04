import { MetadataRoute} from "next";
import { bioProducts } from './shop/SBBProducts/constants';


function slugify(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove non-alphanumeric characters
      .trim()
      .replace(/\s+/g, '-')     // Replace spaces with dashes
  }
  
  export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const productUrls = bioProducts.map(product => ({
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/product/${slugify(product.name)}`
    }));
  
    return [
      { url: `${process.env.NEXT_PUBLIC_BASE_URL}/about` },
      ...productUrls,
    ];
  }