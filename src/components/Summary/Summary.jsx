import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Summary.css";

const Summary = () => {
  useEffect(() => {
    AOS.init({
      duration: 2000, // animation duration (ms)
      easing: "ease-in-out",
      once: true, // animate only once when scrolled into view
    });
  }, []);

  return (
    <div className="flex items-center justify-center mb-10">
      {/* Left Card */}
      <div
        className="card bg-base-100 w-80 h-[650px] shadow-sm"
        data-aos="fade-right"
      >
        <figure className="relative">
          <img src="/resources/home-image-1.webp" alt="Shoes" />
        </figure>
        <div className="card-body absolute top-90">
          <h2 className="card-title dancing-script">Best Quality</h2>
          <p className="font-bold text-2xl">
            WOOD <br /> CRAFTED <br /> CHAIRS
          </p>
          <button className="bg-black text-white px-6 h-10">View All</button>
        </div>
      </div>

      {/* Middle Card */}
      <div
        className="card bg-base-100 w-[400px] shadow-sm mx-5"
        data-aos="fade-up"
      >
        <figure className="relative">
          <img src="/resources/home-image-2.webp" alt="Shoes" />
        </figure>
        <div className="card-body absolute top-86">
          <h2 className="card-title dancing-script">Accessories</h2>
          <p className="font-bold text-2xl">
            STYLISH <br /> WOODEN <br /> LIGHTS
          </p>
          <button className="bg-black text-white px-6 h-10">View All</button>
        </div>
      </div>

      {/* Right Card */}
      <div
        className="card bg-base-100 w-80 h-[650px] shadow-sm"
        data-aos="fade-left"
      >
        <figure className="relative top-70">
          <img
            src="/resources/home-image-3.webp"
            alt="Shoes"
            className="h-[369px] rounded"
          />
        </figure>
        <div className="card-body absolute ">
          <h2 className="card-title dancing-script">New Feel</h2>
          <p className="font-bold text-2xl">
            PLUSH <br /> CUSHION <br /> SOFA
          </p>
          <button className="bg-black text-white px-6 h-10">View All</button>
        </div>
      </div>
    </div>
  );
};

export default Summary;
