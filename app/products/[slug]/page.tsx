import { getProductById, getProductBySlug } from '@/lib/actions'
import React from 'react'
import { redirect } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types'
import { formatNumber } from '@/lib/utils'
import PriceInfoCard from '@/components/PriceInfoCard'
import { getSimilarProducts } from '@/lib/actions'
import ProductCard from '@/components/ProductCard'
import Modal from '@/components/Modal'
import CompetitorProductCard from '@/components/CompetitorProductCard'

type PageProps = {
    params: Promise<{ id: string, slug: string }>;
};

const ProductDetails = async ({params}: PageProps) => {

  const { id, slug } = await params;

  // if (!id) {
  //   throw new Error("product id is missing");
  // }

  //const product: Product = await getProductById(id);

  const product: Product = await getProductBySlug(slug);


  if(!product) redirect('/')

  const expectedSlug = product.url?.split("product-page/")[1];

  console.log('SHOP LINK:', `/products/${id}/${product.url?.split('product-page/')[1]}`);


  // if (expectedSlug && expectedSlug !== slug) {
  //   redirect(`/products/${id}/${expectedSlug}`);
  // }

  const similarProducts = await getSimilarProducts(id);

  const cleanImageUrl = product.image.replace('blur_2,', '');

  function upscaleWixImage(url: string): string {
    return url
      .replace(/blur_2,?/, '') // Remove blur
      .replace(/fill\/w_\d+,h_\d+/, `fit/w_800,h_800`); // Upscale
  }

  return (
    <div className='product-container'>
      <div className='flex gap-28 xl:flex-row flex-col'>
        <div className='product-image'>
          <img
            src={upscaleWixImage(product.image)}
            alt={product.title}
            width={580}
            style={{
              width: '100%',
              height: 'auto',
            }}
            className="w-full h-auto object-contain"
          />
        </div>

        <div className='flex-1 flex flex-col'>
          <div className='flex justify-between items-start gap-5 flex-wrap pb-6'>
            <div className='flex flex-col gap-3'>
              <p className='text-[28px] text-secondary font-semibold'>
                {product.title}
              </p>

              <Link
                href={product.url}
                target="_blank"
                className='text-base text-black opacity-50'
              >
                Visit Product
              </Link>
              Catalog#: SBB-UP0172 | SKU: 0172
            </div>

            <div className='flex items-center gap-3'>
              <div className='product-hearts'>
                <img
                  src="/assets/icons/red-heart.svg"
                  alt="heart"
                  width={20}
                  height={20}
                />

                <p className='text-base font-semibold text-[#D46F77]'>{product.reviewsCount}</p>
              </div>

              <div className='p-2 bg-white-200 rounded-10'>
                <img
                  src="/assets/icons/bookmark.svg"
                  alt="bookmark"
                  width={20}
                  height={20}
                />

              </div>

              <div className='p-2 bg-white-200 rounded-10'>
                <img
                  src="/assets/icons/share.svg"
                  alt="share"
                  width={20}
                  height={20}
                />

              </div>
            </div>
          </div>

          <div className='product-info'>
            <div className='flex flex-col gap-2'>
              <p className='text-[34px] text-secondary font-bold'>
                $ {formatNumber(product.currentPrice)}
              </p>
              <p className='text-[21px] text-black opacity-50 line-through'>
                {product.currency} {formatNumber(product.originalPrice)}
              </p>
            </div>

            <div className='flex flex-col gap-4'>
              <div className='flex gap-3'>
                <div className='product-stars'>
                  <img
                    src="/assets/icons/star.svg"
                    alt='star'
                    width={16}
                    height={16}
                  />
                  <p className='text-sm text-primary-orange font-semibold'>
                    {product.stars || 25}
                  </p>
                </div>

                <div className='product-reviews'>
                  <img
                    src="/assets/icons/comment.svg"
                    alt="comment"
                    width={16}
                    height={16}
                  />
                  <p className='text-sm text-secondary font-semibold'>
                    {product.reviewsCount} Reviews
                  </p>
                </div>
              </div>

              <p className='text-sm text-black opacity-50'>
                <span className='text-primary-green font-semibold'>93% </span> of buyers have recommended this.
              </p>
            </div>
          </div>

          <div>
            
            Price compared amongst all sellers of this product worldwide. 
          </div>

          <div className='my-7 flex flex-col gap-5'>
            <div className='flex gap-5 flex-wrap'>
              <PriceInfoCard
                title="Current Price"
                iconSrc="/assets/icons/price-tag.svg"
                value={`$ ${formatNumber(product.currentPrice)}`}
                borderColor="#b6dbff"
              />
              <PriceInfoCard
                title="Average Price"
                iconSrc="/assets/icons/chart.svg"
                value={`$ ${formatNumber(product.averagePrice)}`}
                borderColor="#b6dbff"
              />
              <PriceInfoCard
                title="Highest Price"
                iconSrc="/assets/icons/arrow-up.svg"
                value={`$ ${formatNumber(product.highestPrice)}`}
                borderColor="#b6dbff"
              />
              <PriceInfoCard
                title="Lowest Price"
                iconSrc="/assets/icons/arrow-down.svg"
                value={`$ ${formatNumber(product.lowestPrice)}`}
                borderColor="#BEFFC5"
              />
            </div>
          </div>

          <Modal productId={id} />
        </div>
      </div>

      <div className='flex flex-col gap-16'>
        <div className='flex flex-col gap-5'>
          <h3>
            Product Description
          </h3 >

          <div className='flex flex-col gap-4'>
            {product?.description?.split('\n')}
          </div>
        </div>

        <button className='btn w-fit mx-auto flex items-center justify-center gap-3 min-w-[200px]'>
          <Image
            src="/assets/icons/bag.svg"
            alt="check"
            width={22}
            height={22}
          />

          <Link href={product.url} className='text-base text-white'>
            Buy Now
          </Link>
        </button>
      </div>
      
      {/* {similarProducts && similarProducts?.length > 0 && (
        <div className='py-14 flex flex-col gap-2 w-full'>
          <p className='section-text'> Other Sellers</p>

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-7 w-full'>
          {similarProducts?.map((product, index) => (
            <div key={product._id} className='flex flex-col items-center text-center'>
              <p className='text-sm font-semibold mb-2'>
                {["UBO Bio", "Life Sensors", "BPS-Bioscience", "RnD Systems", "Ubiquigent"][index % 5]}
              </p>
              <CompetitorProductCard product={product} />
            </div>
          ))}
          </div>
        </div>
      )} */}
    </div>
  )
}

export default ProductDetails
