import React, { useRef, useState } from "react";
import Slider from "react-slick";
// import "./Carousal.css";
import "./GlobalStore.css";

import foot from "../assets/globalstore/foot.jpg";
import globalstore from "../assets/globalstore/globalstore.jpg";
import house from "../assets/globalstore/house.jpg";
import revolve from "../assets/globalstore/revolve.png";

import leftArrow from "../assets/scroll1/left-arrow.svg";
import rightArrow from "../assets/scroll1/rgt-arrow.svg";

const GlobalStore = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const globalImages = [
    { id: 1, img: globalstore },
    { id: 2, img: house },
    { id: 3, img: revolve },
    { id: 4, img: foot }
  ];

  const slidesToShow = 3.2;
  const slidesToScroll = 1;
  const maxSlideIndex = globalImages.length - slidesToShow;

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow,
    slidesToScroll,
    arrows: false,
    afterChange: (index) => setCurrentSlide(index),
  };

  return (
    <div className="carousel-wrapper">
      {/* Left Arrow */}
      {currentSlide > 0 && (
        <div
          className="carousel-arrow left"
          onClick={() => sliderRef.current.slickPrev()}
        >
        </div>
      )}

      {/* Right Arrow */}
      {currentSlide < globalImages.length - slidesToShow && (
        <div
          className="carousel-arrow right"
          onClick={() => sliderRef.current.slickNext()}
        >
        </div>
      )}

      {/* Slider */}
      <Slider {...settings} ref={sliderRef}>
        {globalImages.map((item) => (
          <div key={item.id} >
            <img src={item.img} alt="" className="global-img" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default GlobalStore;
