import React from 'react';
import Category from './Category/Category';
import Price from './Price/Price';
import Colors from './Colors/Colors';
import './Sidebar.css'
import LanguageSelector from './SpecialOffer/SpecialOffer';

const Sidebar = ({handleChange, selectedLanguages, onLanguageToggle}) => {
  return (
  <>
  <section className='sidebar'>
    <div className='logo-container'>
        <h1>🛒</h1>
    </div>
    <section className='scrollsidebar'>

    <LanguageSelector
      selected={selectedLanguages}
      onChange={onLanguageToggle}
    />  
    <Category handleChange={handleChange}/>
    <Price handleChange={handleChange}/>
    <Colors handleChange={handleChange}/>

    </section>

  </section>  
  </>
  );
}

export default Sidebar