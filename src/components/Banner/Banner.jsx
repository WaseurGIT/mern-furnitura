import React from "react";
import "./Banner.css";

const Banner = () => {
  return (
    <div>
      <div className="carousel w-full">
        <div
          id="slide1"
          className="carousel-item relative w-full min-h-[400px] md:min-h-[700px]"
        >
          <img
            src="/resources/banner_img1.webp"
            className="w-full absolute h-full object-cover"
          />
          <h1 className="relative text-4xl top-50 left-20 momo-signature-regular">
            Wooden Style
          </h1>
          <h1 className="relative text-8xl font-semibold top-62 right-50">
            LIVING ROOM
            <br /> <span>FURNITURES</span>
          </h1>
          <button className="bg-black text-white px-6 h-12 relative top-[500px] right-[400px]">
            Shop Now
          </button>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div
          id="slide2"
          className="carousel-item relative w-full min-h-[400px] md:min-h-[700px]"
        >
          <img
            src="/resources/banner_img2.webp"
            className="w-full absolute h-full object-cover"
          />
          <h1 className="relative text-4xl top-50 left-[1220px] momo-signature-regular">
            Great Design
          </h1>
          <h1 className="relative text-8xl font-semibold top-62 left-[630px] text-right">
            HOUSE
            <br /> <span>DECORATION</span>
          </h1>
          <button className="bg-black text-white px-6 h-12 relative top-[500px] left-[50px]">
            Shop Now
          </button>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div
          id="slide3"
          className="carousel-item relative w-full min-h-[400px] md:min-h-[700px]"
        >
          <div>
            <img
              src="/resources/banner_img3.webp"
              className="w-full absolute h-full object-cover"
            />
            <h1 className="relative text-4xl top-54 left-22 momo-signature-regular">
              Unique Design
            </h1>
            <h1 className="relative text-8xl font-semibold top-56 left-20">
              MODERN <br /> <span>SOFA SET</span>
            </h1>
          </div>
          <button className="bg-black text-white px-6 h-12 relative top-[500px] left-20">
            Shop Now
          </button>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
