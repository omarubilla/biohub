import React from 'react'
import './Recommended.css'
import Buttons from '../components/ButtonsSimple'


const Recommended = ({handleClick}) => {
  return (
    <>
    <div>
      <h2 className='recommended-title'>Recommended</h2>
      <div className='recommended-flex'>
      <Buttons onClickHandler={handleClick} value="" title="All Products" />
        <Buttons onClickHandler={handleClick} value="UB Conjugation" title="UB Conjugation" />
        <Buttons onClickHandler={handleClick} value="E3 Ligases" title="E3 Ligases" />
        <Buttons onClickHandler={handleClick} value="UB Deconjugation" title="UB Deconjugation" />
        <Buttons onClickHandler={handleClick} value="C-Terminal Derivatives" title="C-Terminal Derivatives" />
        <Buttons onClickHandler={handleClick} value="Proteasome" title="Proteasome" />
        <Buttons onClickHandler={handleClick} value="TR-FRET" title="TR-FRET" />
        <Buttons onClickHandler={handleClick} value="Chains" title="Chains" />

      </div>
    </div>
    </>
  )
}

export default Recommended
