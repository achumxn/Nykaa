import React, { useRef, useState } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import "./Carousal.css"; // Reuse existing styles  
import "./Deals.css"  

import anarkali from "../assets/deals/anarkali.jpg";
import festive from "../assets/deals/festive.jpg";
import kurtas from "../assets/deals/kurtas.jpg";
import midi from "../assets/deals/midi.jpg";
import multiway from "../assets/deals/multiway.jpg";
import regal from "../assets/deals/regal.jpg";
import saree from "../assets/deals/saree.jpg";
import sharara from "../assets/deals/sharara.jpg";
import shirts from "../assets/deals/shirts.jpg";
import shoes from "../assets/deals/shoes.jpg";
import sling from "../assets/deals/sling.jpg";
import tops from "../assets/deals/tops.jpg";
import watches from "../assets/deals/watches.jpg";

const Deals = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const dealImageArray = [
    { id: 1, img: tops },
    { id: 2, img: anarkali },
    { id: 3, img: multiway },
    { id: 4, img: midi },
    { id: 5, img: shirts },
    { id: 6, img: kurtas },
    { id: 7, img: sling },
    { id: 8, img: shoes },
    { id: 9, img: saree },
    { id: 10, img: sharara },
    { id: 11, img: regal },
    { id: 12, img: watches },
    { id: 13, img: festive },
  ];

  const slidesToShow = 4.2;
  const slidesToScroll = 1;
  const maxSlideIndex = dealImageArray.length - slidesToShow;

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToScroll,
    arrows: false,
    afterChange: (index) => setCurrentSlide(index),
  };

  return (
    <div className="deals-container">
      <div className="sec-heading">
        <span className="caps">TOP CATEGORIES ON OFFER</span>
        <span className="nrml-heading">Deals you don't want to miss</span>
      </div>

      <div className="carousel-wrapper">
        {currentSlide > 0 && (
          <div
            className="carousel-arrow left"
            onClick={() => sliderRef.current.slickPrev()}
          ></div>
        )}

        {currentSlide < maxSlideIndex && (
          <div
            className="carousel-arrow right"
            onClick={() => sliderRef.current.slickNext()}
          ></div>
        )}

        <Slider ref={sliderRef} {...settings}>
          {dealImageArray.map((d) => (
            <div key={d.id}>
              <img src={d.img} alt="deal" className="deals-image" />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Deals;
