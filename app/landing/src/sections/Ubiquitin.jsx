"use client"

import React from 'react'
import { useState } from 'react'
import Button from '../components/Button'
import { arrowRight } from '../assets/icons'
import { statistics } from '../constants'
import { bigShoe1 } from '../assets/images'
import { bigStructure1 } from '../assets/images'
import { shoes } from '../constants'
import ShoeCard from '../components/ShoeCard'
import { useRouter } from 'next/navigation'

const Ubiquitin = () => {

  const [bigShoeImg, setBigShoeImg] = useState
  (bigStructure1)

  const router = useRouter()

  return (
    <section
      id="home"
      className='w-full flex xl:flex-row flex-col justify-center min-h-screen gap-10 max-container'
      >
        <div className='relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:paddig-x pt-28'>
          <p className="text-xl font-montserrat text-vibrantBlue">South Bay Bio</p> 
            <h1 className="mt-10 font-palanquin text-8xl max-sm:text-[72px] max-sm:leading-[82] font-bold">
              <span className='xl:bg-white xl:whitespace-nowrap relative z-10 pr-10'>The New Biohub</span>
                <br />
                  <span className='text-oceanBlue inline-block mt-3'> Ubiquitin </span>
                  Products
            </h1>
            <p className='font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 sm:max-w-sm'>Discover new arrivals, quality products, and constant innovation for your evolving research.</p>
            <div onClick={() => router.push('/shop')}>
              <Button label="Shop now" iconURL={arrowRight} />
            </div>

            <div className='flex justify-starts items-start flex-wrap w-full mt-20 gap-16'>
              {statistics.map((stat) => (
                <div key={stat.label}>
                  <p className='text-4xl font-palanquin font-bold'>{stat.value}</p>
                  <p className='leading-7 font-montserrat text-slate-gray'>{stat.label}</p>
                </div>
              ))}
            </div>
        </div>
        <div className='relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40 bg-primary bg-hero bg-cover bg-center'>
          <img
            src={bigShoeImg}
            alt="shoe collection"
            width={1210}
            height={1300}
            className='object-contain relative z-10'
          />

          <div className='flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6'>
            {shoes.map((shoe) => (
              <div key={shoe}>
                <ShoeCard
                  imgURL={shoe}
                  changeBigShoeImage= {(shoe) => setBigShoeImg (shoe)} 
                  bigShoeImg={bigShoeImg}
                />
              </div>
            ))}
          </div>
        </div>
    </section>
  )
}

export default Ubiquitin
