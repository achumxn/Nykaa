import React, { useRef, useState } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Carousal.css";

// Import images
import bags from "../assets/scroll1/bags.jpg";
import footlocker from "../assets/scroll1/footlocker.jpg";
import footwear from "../assets/scroll1/footwear.jpg";
import globalstore from "../assets/scroll1/globalstore.jpg";
import hiddengem from "../assets/scroll1/hiddengem.jpg";
import indianwear from "../assets/scroll1/indianwear.jpg";
import jewellery from "../assets/scroll1/jewellery.jpg";
import lingerie from "../assets/scroll1/lingerie.jpg";
import luxeedit from "../assets/scroll1/luxeedit.jpg";
import revolve from "../assets/scroll1/revolve.jpg";
import sports from "../assets/scroll1/sports.jpg";
import sunglass from "../assets/scroll1/sunglass.jpg";
import watches from "../assets/scroll1/watches.jpg";
import western from "../assets/scroll1/western.jpg";

const Carousal = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    { id: 1, img: western },
    { id: 2, img: indianwear },
    { id: 3, img: footwear },
    { id: 4, img: lingerie },
    { id: 5, img: sports },
    { id: 6, img: bags },
    { id: 7, img: jewellery },
    { id: 8, img: watches },
    { id: 9, img: sunglass },
    { id: 10, img: revolve },
    { id: 11, img: globalstore },
    { id: 12, img: hiddengem },
    { id: 13, img: luxeedit },
    { id: 14, img: footlocker },
  ];

  const slidesToShow = 9.5;
  const slidesToScroll = 1;

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToScroll,
    arrows: false,
    afterChange: (index) => setCurrentSlide(index),
  };

  const maxSlideIndex = images.length - slidesToShow;

  return (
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
        {images.map((d) => (
          <div key={d.id}>
            <img src={d.img} alt="carousel item" className="carousel-image" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousal;
