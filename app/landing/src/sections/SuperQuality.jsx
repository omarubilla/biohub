import React from 'react'
import { useState } from 'react'
import Button from '../components/Button'
import { arrowRight } from '../assets/icons'
import { statistics } from '../constants'
import { bigShoe1, collectionBackground } from '../assets/images'
import { bigStructure1 } from '../assets/images'
import { shoes } from '../constants'
import ShoeCard from '../components/ShoeCard'
import { shoe8 } from '../assets/images'
import { pymol } from '../assets/images'

const SuperQuality = () => {
  return (
    <section
        id="about-us"
        className='flex justify-between items-center max-lg:flex-col gap-10 w-full max-container'
    >
        <div className='flex flex-1 flex-col'>
            <h2 className="mt-10 font-palanquin text-4xl capitalize font-bold lg:max-w-lg">
                We Provide You
                <br />
                  <span className='text-oceanBlue inline-block mt-3'> Custom </span>
                  <span className='text-oceanBlue'> Biochemical </span>
                  Solutions
            </h2>
            <p className='mt-4 lg:max-w-lg info-text'>
                Assay development, protein labeling & antibody conjugation, expression, and purification.
            </p>
            <p className='mt-6 lg:max-w-lg info-text'>
                Providing you with unmatched quality, innovation, and a touch of genius.
            </p>
            <div className='mt-11'>
            <Button label="Custom Order" iconURL={arrowRight} />
            </div>
        </div>
        <div className="relative flex justify-center items-center">
            {/* Background Image */}
            <img
                src={collectionBackground}
                alt="bg"
                width={570}
                height={522}
                className="absolute object-contain"
            />
            {/* Foreground Image */}
            <img
                src={pymol}
                alt="pymol"
                width={570}
                height={522}
                className="relative object-contain"
            />
        </div>
    </section>
  )
}

export default SuperQuality
