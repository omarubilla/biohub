import React from 'react'
import './Products.css'
import { AiFillStar } from 'react-icons/ai'
import {BsFillBagHeartFill} from 'react-icons/bs'
import Card from '../SBBProducts/Card'

const Products = ({result}) => { 
  return (
    <>
    <section className='grid grid-cols-3 gap-6 items-stretch ml-[15rem] mt-8'> {result} </section>
    </>
  )
}

export default Products