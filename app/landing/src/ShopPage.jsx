'use client'

import { CustomerReviews, Footer, Ubiquitin, PopularProducts, Services, SpecialOffer, Subscribe, NewProducts } from "./sections";
import Nav from "./components/Nav";
import Navigation from "./Navigation/Nav";
import Products from "./Products/Products";
import Recommended from "./Recommended/Recommended";
import Sidebar from "./Sidebar/Sidebar";
// import { BrowserRouter as Router, Routes, Route } from 
// "react-router-dom";
import Landing from "./Landing";

//Database
import { bioProducts } from './constants';
import { useState } from "react";
import Card from "./components/Card";
import './index.css'
import { Link } from "next/link";
import { useEffect, useState } from "react";
import { getAllProducts } from "@/lib/actions";

function App() {

  const [allProducts, setAllProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [query, setQuery] = useState("")

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getAllProducts();
      setAllProducts(data);
    };

    fetchProducts();
  }, []);
  
  //---INput Filter ----
  const handleInputChange = (event) => {
    setQuery(event.target.value)
  }

  // const filteredItems = bioProducts.filter(
  //   (product) => 
  //   product.name.toLocaleLowerCase().indexOf(query.toLocaleLowerCase()) !== -1)
  
  const filteredItems = allProducts.filter(
    (product) =>
      product.title.toLowerCase().includes(query.toLowerCase())
  );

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

  function filteredData(products, selected, query) {
    let filteredProducts = query ? filteredItems : products;

    if (query) {
      filteredProducts = filteredItems
    }

    if (selected) {
      filteredProducts = filteredProducts.filter(
        ({ category, subcategory, company, newPrice, title }) => {
          if (typeof selected === "object" && selected.minPrice !== undefined) {
            return newPrice >= selected.minPrice && newPrice <= selected.maxPrice;
          }
          return (
            category === selected ||
            subcategory === selected ||
            company === selected ||
            title === selected
          );
        }
      );
    }
    
    return filteredProducts.map(({id, url, img, title, category, rating, reviews, prevPrice, newPrice}) => (
      <ProductCard
      id={id} 
      url={url}
      key={Math.random()}
      img={img}
      title={title}
      category={category}
      rating={rating}
      reviews={reviews}
      prevPrice={prevPrice}
      newPrice={newPrice}
      />
    ))
  }

  const result = filteredData(allProducts, selectedCategory, query)


  return (
    <>
    <Sidebar handleChange={handleChange} />
    <Navigation query={query} handleInputChange={handleInputChange} />
    <Recommended handleClick={handleClick} />
    <Products result={result}/>

    </>
  );
}

export default App