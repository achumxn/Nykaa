import React, { useContext } from "react";
import "./Banner.css";
import poster from "../assets/poster/poster.avif"


const Banner = () =>{
    return(
        <>
            <div className="image-wrapper">
                <img src={poster}/>
            </div>
        </>
    )
}
export default Banner