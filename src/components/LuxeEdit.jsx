import React from 'react'
import './LuxeEdit.css'

import img1 from "../assets/luxe/first.jpg";
import img2 from "../assets/luxe/second.jpg";
import img3 from "../assets/luxe/third.jpg";
import img4 from "../assets/luxe/forth.jpg";
import img5 from "../assets/luxe/fifth.jpg";
import img6 from "../assets/luxe/sixth.jpg";
import img7 from "../assets/luxe/seven.jpg";
import img8 from "../assets/luxe/eight.jpg";

const LuxeEdit = () => {
    return (
        <div>
            <div className="luxe-container">
                <div className="image-grid">
                    <img src={img1} />
                    <img src={img2} />
                    <img src={img3} />
                    <img src={img4} />
                    <img src={img5} />
                    <img src={img6} />
                    <img src={img7} />
                    <img src={img8} />
                    
                </div>
            </div>
        </div>
    )
}

export default LuxeEdit
