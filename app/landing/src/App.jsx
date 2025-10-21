import { CustomerReviews, Footer, Ubiquitin, PopularProducts, Services, SpecialOffer, Subscribe, NewProducts } from "./sections";
import Nav from "./components/Nav";
import Navigation from "./Navigation/Nav";
import Products from "./Products/Products";
import Recommended from "./Recommended/Recommended";
import Sidebar from "./Sidebar/Sidebar";
import { BrowserRouter as Router, Routes, Route } from 
"react-router-dom";
// import Landing from "./Landing";
import ShopPage from "./ShopPage";
import PriceWise from "./PriceWise";

//Database
import { bioProducts } from './constants';
import { useState } from "react";
import Card from "./components/Card";
import './index.css'

const App = () => {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<ShopPage/>} /> 
        <Route path="/skills" element={<ShopPage/>} />
        <Route path="/projects" element={<PriceWise/>} />
        {/* <Route path="/contact" element={<Contact/>} /> */}
      </Routes>
    </Router>
  );
};


// const App = () => (
//   <main className="relative">
//     <Nav />
//     <section className="xl:padding-l wide:padding-r padding:-b">
//       <Ubiquitin />
//     </section>

//     <section className="padding">
//       <PopularProducts />
//     </section>

//     <section className="padding">
//       <NewProducts />
//     </section>

//     <section className="padding-x py-10">
//       <Services />
//     </section>

//     <section className="padding">
//       <SpecialOffer />
//     </section>

//     <section className="bg-pale-blue padding">
//       <CustomerReviews />
//     </section>

//     <section className="padding-x py-10">
//       <Subscribe />
//     </section>

//     <section className="bg-oceanBlue">
//       <Footer />
//     </section>
    
//   </main>
// );

// function App() {

//   const [selectedCategory, setSelectedCategory] = useState(null)
//   const [query, setQuery] = useState("")

//   //---INput Filter ----
//   const handleInputChange = (event) => {
//     setQuery(event.target.value)
//   }

//   const filteredItems = bioProducts.filter(
//     (product) => 
//     product.name.toLocaleLowerCase().indexOf(query.toLocaleLowerCase()) !== -1)
  
//   //---RADio Filter ----

//   const handleChange = (event) => {
//     const value = event.target.value;
//       // Handle price range inputs
//       if (value === "0-100") {
//         setSelectedCategory({ minPrice: 0, maxPrice: 100 });
//       } else if (value === "100-200") {
//         setSelectedCategory({ minPrice: 101, maxPrice: 200 });
//       } else if (value === "200-300") {
//         setSelectedCategory({ minPrice: 201, maxPrice: 300 });
//       } else if (value === "300-400") {
//         setSelectedCategory({ minPrice: 301, maxPrice: 400 });
//       } else if (value === "400+") {
//         setSelectedCategory({ minPrice: 401, maxPrice: Infinity });
//       } else {
//         // For non-price selections (e.g., categories, colors)
//         setSelectedCategory(value);
//       }
//     };
  
  
//   //---Buttons Filter ----

//   const handleClick = (event) => {
//     setSelectedCategory(event.target.value)
//   }

//   function filteredData(products, selected, query) {
//     let filteredProducts = products

//     if (query) {
//       filteredProducts = filteredItems
//     }

//     //selected filter
//     if (selected) {
//       filteredProducts = filteredProducts.filter(
//         ({category, subcategory, color, company, 
//         newPrice, title}) => {
//           if (typeof selected === "object" && selected.minPrice !== undefined && selected.maxPrice !== undefined) {
//             // Handle price range filter
//             return newPrice >= selected.minPrice && newPrice <= selected.maxPrice;
//           }
//           return (
//             category === selected ||
//             subcategory === selected || 
//             color === selected || 
//             company === selected || 
//             newPrice === selected || 
//             title === selected
//           );
//         }
//       );
//     }
    
//     return filteredProducts.map(({img, title, category, rating, reviews, prevPrice, newPrice}) => (
//       <Card 
//       key={Math.random()}
//       img={img}
//       title={title}
//       category={category}
//       rating={rating}
//       reviews={reviews}
//       prevPrice={prevPrice}
//       newPrice={newPrice}
//       />
//     ))
//   }

//   const result = filteredData(bioProducts, selectedCategory, query)


//   return (
//     <>
//     <Sidebar handleChange={handleChange} />
//     <Navigation query={query} handleInputChange={handleInputChange} />
//     <Recommended handleClick={handleClick} />
//     <Products result={result}/>

//     </>
//   );
// }

export default App

