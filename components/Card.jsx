import React from 'react'
import { AiFillStar } from 'react-icons/ai'
import {BsFillBagHeartFill} from 'react-icons/bs'

const Card = ({img, title, category, rating, reviews, prevPrice, newPrice}) => {
  return (
    <section className='card'>
            
            <h3 className='card-title'> {title}</h3>

            <img src={img} 
            alt="K48 Penta-Ubiquitin"
            className='card-img' 
            />
                <div className='card-details'>
                        {/* Render stars dynamically */}
                        <section className="card-reviews flex items-center gap-1">
                          {Array.from({ length: rating }).map((_, index) => (
                            <AiFillStar key={index} className="text-yellow-500" />
                          ))}
                        </section>

                        <section className='card-price'>
                            <div className='price'>
                                <del>${prevPrice}</del> ${newPrice}
                            </div>

                            <div className='bag'>
                                <BsFillBagHeartFill
                                className='bag-icon'/>
                            </div>

                        </section>
                </div>
        </section>
  )
}

export default Card
