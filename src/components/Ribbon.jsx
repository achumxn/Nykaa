import React from 'react';
import ribbon from "../assets/ribbon.avif";
import './Ribbon.css'

const Ribbon = () => {

    return (
        <>
            <div className="ribbon-container" >
                <div className='ribbon-image'>
                    <img src={ribbon} alt="" />
                </div>
            </div>
        </>
    )
}

export default Ribbon
