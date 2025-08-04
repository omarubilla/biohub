import React from 'react'
import { Product } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import PriceInfoCard from './PriceInfoCard';
import { formatNumber } from '@/lib/utils'  // adjust if you're formatting price numbers

interface Props {
    product: Product;
}

const CompetitorProductCard = ({ product }: Props) => {
    return (
      <Link href={`/products/${product.slug}`} className="product-card">
        <div className="product-card_img-container">
          <img
            src={product.image}
            alt={product.title}
            width={200}
            height={200}
            className="product-card_img"
          />
        </div>
  
        <div className="flex flex-col gap-3">
          <h3 className="product-title">{product.title}</h3>
  
          <div className="flex justify-between">
            <p className="text-black opacity-50 text-lg capitalize">
              {product.category}
            </p>
            <p className="text-black text-lg font-semibold">
              <span>{product?.currency}</span>
              <span>{product?.currentPrice}</span>
            </p>
          </div>
  
          {/* PRICE INFO SECTION */}
          <div className="mt-4 flex justify-center">
            <div className="w-[180px]">
              {/* <PriceInfoCard
                title={priceCardConfig.title}
                iconSrc={priceCardConfig.iconSrc}
                value={`$ ${formatNumber(value)}`}
                borderColor={priceCardConfig.borderColor}
              /> */}
            </div>
          </div>
        </div>
      </Link>
    )
  }
  
  export default CompetitorProductCard