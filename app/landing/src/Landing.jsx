"use client"
import { CustomerReviews, Footer, Ubiquitin, PopularProducts, Services, SpecialOffer, Subscribe, NewProducts } from "./sections";
import Nav from "./components/Nav";
import Navigation from "./Navigation/Nav";
import Products from "./Products/Products";
import Recommended from "./Recommended/Recommended";
import Sidebar from "./Sidebar/Sidebar";
import { BrowserRouter as Router, Routes, Route } from 
"react-router-dom";

//Database
import { bioProducts } from './constants';
import { useState } from "react";
import Card from "./components/Card";
import './index.css'

import React from "react";
import SuperQuality from "./sections/SuperQuality";

const Landing = () => {
  return (
    <main className="relative">

      <section className="xl:padding-l wide:padding-r padding:-b">
        <Ubiquitin />
      </section>

      <section className="padding">
        <PopularProducts />
      </section>

      <section className="padding">
        <NewProducts />
      </section>

      <section className="padding">
        <SuperQuality />
      </section>

      <section className="padding-x py-10">
        <Services />
      </section>

      <section className="padding">
        <SpecialOffer />
      </section>

      <section className="bg-pale-blue padding">
        <CustomerReviews />
      </section>

      <section className="padding-x py-10">
        <Subscribe />
      </section>

      <section className="bg-oceanBlue">
        <Footer />
      </section>
    </main>
  );
};

export default Landing;