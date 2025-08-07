import React from 'react';
import { AiFillStar } from 'react-icons/ai';
import { BsFillBagHeartFill } from 'react-icons/bs';
import Link from 'next/link';

const Card = ({ id, img, title, category, rating, reviews, prevPrice, newPrice, url }) => {
    console.log(url?.split("product-page/")[1])
    return (
        <Link href={`/products/${url?.split("product-page/")[1]}`} className="card">
            <div>
                <h3 className="card-title">{title}</h3>
                <img src={img} alt={title} className="card-img" />
                <div className="card-details">
                    <section className="card-reviews flex items-center gap-1">
                        {Array.from({ length: rating }).map((_, index) => (
                            <AiFillStar key={index} className="text-yellow-500" />
                        ))}
                    </section>
                    <section className="card-price">
                        <div className="price">
                            <del>${prevPrice}</del> ${newPrice}
                        </div>
                        <div className="bag">
                            <BsFillBagHeartFill className="bag-icon" />
                        </div>
                    </section>
                </div>
            </div>
        </Link>
    );
};

export default Card;
