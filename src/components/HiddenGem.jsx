import React from 'react'
import './LuxeEdit.css'

import img1 from "../assets/HiddenGem/1.jpg";
import img2 from "../assets/HiddenGem/2.jpg";
import img3 from "../assets/HiddenGem/3.jpg";
import img4 from "../assets/HiddenGem/4.jpg";
import img5 from "../assets/HiddenGem/5.jpg";
import img6 from "../assets/HiddenGem/6.jpg";
import img7 from "../assets/HiddenGem/7.jpg";
import img8 from "../assets/HiddenGem/8.jpg";

const HiddenGem = () => {

    const luxeContainerStyle = {
        width: "100%",
        minHeight: "100vh",
        background: "rgb(26, 5, 5)",
        cursor:"pointer"
    };


    return (
        <div>
            <div className="Hidden-container" style={luxeContainerStyle}>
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

export default HiddenGem
