import React, { useRef, useState } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Deals.css";
import './Stores.css'

// Store images
import women from "../assets/Stores/women.jpg";
import hidden from "../assets/Stores/hidden.jpg";
import home from "../assets/Stores/home.jpg";
import house from "../assets/Stores/house.jpg";
import kids from "../assets/Stores/kids.jpg";
import luxe from "../assets/Stores/luxe.jpg";
import men from "../assets/Stores/men.jpg";
import revolve from "../assets/Stores/revolve.jpg";
import globalstore from "../assets/Stores/globalstore.jpg";

const Stores = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const storeItems = [
    { id: 1, img: women, desc: "Women" },
    { id: 2, img: hidden, desc: "Hidden Gems" },
    { id: 3, img: home, desc: "Home" },
    { id: 4, img: house, desc: "House of Nykaa" },
    { id: 5, img: kids, desc: "Kids" },
    { id: 6, img: luxe, desc: "Luxe Edit" },
    { id: 7, img: men, desc: "Men" },
    { id: 8, img: revolve, desc: "Revolve" },
    { id: 9, img: globalstore, desc: "Global Store" },
  ];

  const slidesToShow = 6.5; // Adjust as needed
  const slidesToScroll = 1;

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 8.7,
    slidesToScroll,
    arrows: false,
    afterChange: (index) => setCurrentSlide(index),
  };

  const maxSlideIndex = storeItems.length - slidesToShow;

  return (
    <div className="stores-sec">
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
          {storeItems.map((item) => (
            <div key={item.id} className="store-cards">
              <img src={item.img} alt="store" className="store-image" style={{ height: "142px" }} />
              <span>{item.desc}</span>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Stores;
