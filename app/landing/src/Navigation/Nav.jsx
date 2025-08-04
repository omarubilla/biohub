import React from 'react'
import './Nav.css'
import {FiHeart} from 'react-icons/fi'
import {AiOutlineUserAdd} from 'react-icons/ai'
import { TiShoppingCart } from "react-icons/ti";

const Nav = ({ handleInputChange, query }) => {
    return (
      <nav>
        <div className="nav-container">
          <input
            className="search-input"
            type="text"
            onChange={handleInputChange}
            value={query}
            placeholder="Enter your search"
          />
        </div>
        <div className="profile-container flex justify-center items-center gap-4">
          <a href="#">
            <FiHeart className="nav-icons" />
          </a>
          <a href="">
            <TiShoppingCart className="nav-icons" />
          </a>
          <a href="">
            <AiOutlineUserAdd className="nav-icons" />
          </a>
        </div>
      </nav>
    );
  };
  
  export default Nav;
