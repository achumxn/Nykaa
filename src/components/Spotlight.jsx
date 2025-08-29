import React from 'react'
import './Spotlight.css'
import forever from "../assets/spotlight/forever.jpg"
import twenty from "../assets/spotlight/twenty.jpg"
import libas from "../assets/spotlight/libas.jpg"
import puma from "../assets/spotlight/puma.jpg"
import cider from "../assets/spotlight/cider.jpg"
import autumn from "../assets/spotlight/autumn.jpg"
import usp from "../assets/spotlight/uspolo.jpg"
import souled from "../assets/spotlight/souled.jpg"
import vps from "../assets/spotlight/vps.jpg"
import pure from "../assets/spotlight/pure.jpg"

const Spotlight = () => {

    const spotlightImages = [
        { id: 1, img: forever, offer: "Upto 50% off", desc: "Stylish & elegant dresses" },
        { id: 2, img: twenty, offer: "Upto 70% off", desc: "Chic dresses and tops" },
        { id: 3, img: libas, offer: "Min 30% off", desc: "Stylish ethnic wear" },
        { id: 4, img: puma, offer: "Min 40% off", desc: "Bestselling activewear" },
        { id: 5, img: cider, offer: "Upto 60% off", desc: "Trendiest global styles" },
        { id: 6, img: autumn, offer: "Upto 25% off", desc: "Chic printed co-ords" },
        { id: 7, img: usp, offer: "Upto 50% off", desc: "Comfort-first styles" },
        { id: 8, img: souled, offer: "Min 30% off", desc: "Cool casuals" },
        { id: 9, img: vps, offer: "Min 50% off", desc: "Cute ethnics & casuals" },
        { id: 10, img: pure, offer: "Upto 30% off", desc: "Aesthetic home decor" },
    ];



    return (
        <div>
            <div className="sec-heading-two">
                <span className="caps">IN THE SPOTLIGHT</span>
                <span className="nrml-heading">Hottest brands on offer</span>
            </div>
            <div className="spotlight-container">
                <div className="image-container">
                    {spotlightImages.map((data) => (
                        <div className="card" key={data.id}>
                            <img src={data.img} />
                            <div className="spot-desc">
                                <span className='offer'>{data.offer}</span>
                                <span className='desc'>{data.desc}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Spotlight
