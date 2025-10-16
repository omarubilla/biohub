'use client';

import React from 'react';
import { useState } from 'react';
//import "./SpecialOffer.css";


const LIST_DATA = [
    { id: "1", value: "His6-UBE2K, human recombinant" },
    { id: "2", value: "UBE2L3, human recombinant" },
    { id: "3", value: "UBE2D3, human recombinant" },
    { id: "4", value: "UBE2D2, human recombinant" },
    { id: "5", value: "UBE2D1, human recombinant" },
    { id: "6", value: "Ubiquitin Activating Enzyme (UBA1), human recombinant (His-tagged)"},
    { id: "7", value: "Ubiquitin Activating Enzyme (UBA1), human recombinant" },

  ];
  
  
  function LanguageSelector({ selected = [], onChange }) {

    const [checkedList, setCheckedList] = useState([]);

    const handleSelect = (event) => {
  
    }

    return (
      <div className="sidebar-block">
        {/* <h3 className="sidebar-title">Special Offer: Select E1s/E2s</h3>
        <div className="card-body">
          {LIST_DATA.map((item) => {
            const id = `lang-${item.id}`;
            const isChecked = selected.includes(item.value);
            return (
              <div key={item.id} className="checkbox-container">
                <input
                  type="checkbox"
                  id={id}
                  value={item.value}
                  checked={isChecked}
                  onChange={onChange}
                />
                <label htmlFor={id}>{item.value}</label>
              </div>
            );
          })}
        </div> */}
      </div>
    );
  }

  export default LanguageSelector; // <-- add this
