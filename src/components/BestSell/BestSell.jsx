import "./BestSell.css";
import SectionTitle from "../SectionTitle/SectionTitle";

const BestSell = () => {
  return (
    <div className="my-20">
      <SectionTitle
        subHeading={"BEST SELLERS"}
        heading={"BACK IN STOCK"}
      ></SectionTitle>
      <div className="flex items-center justify-center gap-5">
        {/* 1 */}
        <div className="best-card w-85 shadow-sm bg-[#fae6ca]">
          <figure>
            <img src="/resources/shop-1.webp" alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title font-bold text-xl">PLYWOOD TABLE</h2>
            <p className="font-semibold text-lg">$3,560.00</p>
          </div>
        </div>
        {/* 2 */}
        <div className="best-card w-85 shadow-sm bg-[#fae6ca]">
          <figure>
            <img src="/resources/shop-2.webp" alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title font-bold text-xl">L SHAPE SOFA</h2>
            <p className="font-semibold text-lg">$4,000.00</p>
          </div>
        </div>
        {/* 3 */}
        <div className="best-card w-85 shadow-sm bg-[#fae6ca]">
          <figure>
            <img src="/resources/shop-3.webp" alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title font-bold text-xl">STANDARD SOFA</h2>
            <p className="font-semibold text-lg">$7,500.00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BestSell;
