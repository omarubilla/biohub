import React from 'react';
import { AiFillStar } from 'react-icons/ai';
import { BsFillBagHeartFill } from 'react-icons/bs';
import Link from 'next/link';


const Card = ({ id, img, title, category, rating, reviews, prevPrice, newPrice, url }) => {
    console.log(url?.split("product-page/")[1])
    return (
        <Link
            href={`/products/${url?.split("product-page/")[1]}`}
            className="card flex flex-col justify-between rounded-lg border p-4 shadow-sm hover:shadow-md transition"
        >
            {/* --- TITLE --- */}
            <h3
                className="card-title font-semibold text-lg leading-tight break-words overflow-hidden mb-3 text-black"
                style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                }}
            >
                {title}
            </h3>

            {/* --- IMAGE --- */}
            <div className="flex items-center justify-center h-[260px] mb-3">
                <img src={img} alt={title} className="object-contain max-h-full w-full" />
            </div>

            {/* --- PRICE + ICON --- */}
            <div className="card-details flex items-center justify-between mt-auto">
                {/* <section className="card-reviews flex items-center gap-1">
                    {Array.from({ length: rating }).map((_, index) => (
                        <AiFillStar key={index} className="text-yellow-500" />
                    ))}
                </section> */}
                <section className="card-price flex items-center justify-between w-full">
                    <div className="price text-lg font-medium text-blue-800">
                        ${newPrice}
                        {/* <del>${prevPrice}</del> */}
                    </div>
                    {/* <div className="bag">
                        <BsFillBagHeartFill className="bag-icon text-xl" />
                    </div> */}
                </section>
            </div>
        </Link>
    );
};

export default Card;
