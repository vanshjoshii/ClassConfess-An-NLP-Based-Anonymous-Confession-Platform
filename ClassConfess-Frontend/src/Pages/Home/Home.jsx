import React, { useState } from "react";
import ConfessionList from "../../components/confession/Confession";
import Section1 from "../../components/Hero/Section1";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";


export default function Home() {    
      const [queryParams, setQueryParams] = useState({
    category: "",
  });    
    return (
        <>
        <Navbar />
        <Section1 setQueryParams={setQueryParams} />
        <ConfessionList queryParams={queryParams} />
        <Footer></Footer>
        </>
    );
    }