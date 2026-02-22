import React from "react";
import PostDialog from "../../components/PostDialog/PostDialog";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer"; 

export default function Post() {
    return (
        <div>
            <Navbar></Navbar>
            <PostDialog></PostDialog>
            <Footer></Footer>
        </div>
    );
}