export type PriceHistoryItem = {
    price: number;
  };
  
  export type User = {
    email: string;
  };
  
  export type Product = {
    _id?: string;
    url: string;
    slug: string;
    currency: string;
    image: string;
    title: string;
    currentPrice: number;
    originalPrice: number;
    priceHistory: PriceHistoryItem[] | [];
    highestPrice: number;
    lowestPrice: number;
    averagePrice: number;
    discountRate: number;
    description: string;

      /** —— NEW FIELDS —— */
    productOverview?: string;
    specification?: {
      quantity?: string;
      molecularWeight?: string;
      purity?: string;
      substrateProperties?: string;
      storageBuffer?: string;
      solubility?: string;
    };
    certificatesOfAnalysis?: {
      label?: string;
      url: string;         // must start with "SBB…"
    };
    citationsAndReferences?: string[];

    /** —————————— */


    category: string;
    reviewsCount: number;
    stars: number;
    isOutOfStock: Boolean;
    users?: User[];
  };
  
  export type NotificationType =
    | "WELCOME"
    | "CHANGE_OF_STOCK"
    | "LOWEST_PRICE"
    | "THRESHOLD_MET";
  
  export type EmailContent = {
    subject: string;
    body: string;
  };
  
  export type EmailProductInfo = {
    title: string;
    url: string;
  };