import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./BestSell.css";
import SectionTitle from "../SectionTitle/SectionTitle";

const BestSell = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500, // animation time (ms)
      easing: "ease-in-out",
      once: true, // only animate once per scroll
    });
  }, []);

  return (
    <div className="my-20" data-aos="zoom-in">
      <SectionTitle
        subHeading={"BEST SELLERS"}
        heading={"BACK IN STOCK"}
      ></SectionTitle>

      <div
        className="flex items-center justify-center gap-5 mt-10"
        data-aos="zoom-in"
      >
        {/* 1 */}
        <div className="best-card w-85 shadow-sm bg-[#fae6ca] hover:bg-white duration-500">
          <figure>
            <img src="/resources/shop-1.webp" alt="Shoes" />
          </figure>
          <div className="card-body text-center">
            <h2 className="card-title font-bold text-xl">PLYWOOD TABLE</h2>
            <p className="font-semibold text-lg">$3,560.00</p>
          </div>
        </div>

        {/* 2 */}
        <div
          className="best-card w-85 shadow-sm bg-[#fae6ca] hover:bg-white duration-500"
          data-aos-delay="150"
        >
          <figure>
            <img src="/resources/shop-2.webp" alt="Shoes" />
          </figure>
          <div className="card-body text-center">
            <h2 className="card-title font-bold text-xl">L SHAPE SOFA</h2>
            <p className="font-semibold text-lg">$4,000.00</p>
          </div>
        </div>

        {/* 3 */}
        <div
          className="best-card w-85 shadow-sm bg-[#fae6ca] hover:bg-white duration-500"
          data-aos-delay="300"
        >
          <figure>
            <img src="/resources/shop-3.webp" alt="Shoes" />
          </figure>
          <div className="card-body text-center">
            <h2 className="card-title font-bold text-xl">STANDARD SOFA</h2>
            <p className="font-semibold text-lg">$7,500.00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BestSell;
