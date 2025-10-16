"use client"

//import { CustomerReviews, Footer, Ubiquitin, PopularProducts, Services, SpecialOffer, Subscribe, NewProducts } from "./sections";
import Nav from "./SBBProducts/components/Nav";
import Navigation from "./SBBProducts/Navigation/Nav";
import Products from "./SBBProducts/Products";
import Recommended from "./SBBProducts/Recommended/Recommended";
import Sidebar from "./SBBProducts/Sidebar/Sidebar";
// import Landing from "./Landing";
import { useRouter } from "next/router";

//Database
import { bioProducts } from './SBBProducts/constants';
import { useState } from "react";
import Card from "./SBBProducts/components/Card";
//import './index.css'

function App() {

  const [selectedLanguages, setSelectedLanguages] = useState([]); // NEW
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [query, setQuery] = useState("")

  //---INput Filter ----
  const handleInputChange = (event) => {
    setQuery(event.target.value)
  }

  const filteredItems = bioProducts.filter(
    (product) => 
    product.name.toLocaleLowerCase().indexOf(query.toLocaleLowerCase()) !== -1)
  
  //---RADio Filter ----

  const handleChange = (event) => {
    const value = event.target.value;
      // Handle price range inputs
      if (value === "0-100") {
        setSelectedCategory({ minPrice: 0, maxPrice: 100 });
      } else if (value === "100-200") {
        setSelectedCategory({ minPrice: 101, maxPrice: 200 });
      } else if (value === "200-300") {
        setSelectedCategory({ minPrice: 201, maxPrice: 300 });
      } else if (value === "300-400") {
        setSelectedCategory({ minPrice: 301, maxPrice: 400 });
      } else if (value === "400+") {
        setSelectedCategory({ minPrice: 401, maxPrice: Infinity });
      } else {
        // For non-price selections (e.g., categories, colors)
        setSelectedCategory(value);
      }
    };
  
  
  //---Buttons Filter ----

  const handleClick = (event) => {
    setSelectedCategory(event.target.value)
  }

  // NEW: tutorial widget handler — name it specific to avoid collisions
  const handleLanguageToggle = (event) => {
    const { checked, value } = event.target;
    setSelectedLanguages((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  };

  function filteredData(products, selected, query) {
    let filteredProducts = products

    if (query) {
      filteredProducts = filteredItems
    }

    //selected filter
    if (selected) {
      filteredProducts = filteredProducts.filter(
        ({category, subcategory, color, company, 
        newPrice, title}) => {
          if (typeof selected === "object" && selected.minPrice !== undefined && selected.maxPrice !== undefined) {
            // Handle price range filter
            return newPrice >= selected.minPrice && newPrice <= selected.maxPrice;
          }
          return (
            category === selected ||
            subcategory === selected || 
            color === selected || 
            company === selected || 
            newPrice === selected || 
            title === selected
          );
        }
      );
    }
    
    return filteredProducts.map(
      ({id, url, img, title, category, rating, reviews, prevPrice, newPrice}) => {
        
      console.log("Rendering product with ID:", id.toString());

      return (
        <Card 
        key={Math.random()}
        id={id.toString()}
        url={url}
        img={img}
        title={title}
        category={category}
        rating={rating}
        reviews={reviews}
        prevPrice={prevPrice}
        newPrice={newPrice}
        />
      );
    }
    );
  }

  const result = filteredData(bioProducts, selectedCategory, query)


  return (
    <>
    <Sidebar handleChange={handleChange} selectedLanguages={selectedLanguages} onLanguageToggle={handleLanguageToggle}/>
    <Navigation query={query} handleInputChange={handleInputChange} />
    <Recommended handleClick={handleClick} />
    <Products result={result}/>

    </>
  );
}

export default App