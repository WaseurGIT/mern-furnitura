import SectionTitle from "../SectionTitle/SectionTitle";

const LatestCollection = () => {
  return (
    <div>
      <div className="flex items-center gap-10 ml-50">
        <SectionTitle
          subHeading={"LATEST COLLECTIONS"}
          heading={"HANDCRAFTED FURNITURES"}
        ></SectionTitle>
        <div className="flex items-center gap-10 mr-50">
          <h1 className="text-2xl font-semibold text-[#2ce877]">ALL</h1>
          <h1 className="text-2xl font-semibold text-[#2ce877]">
            WOOD FURNITURE
          </h1>
          <h1 className="text-2xl font-semibold text-[#2ce877]">
            MODERN FURNITURE
          </h1>
          <h1 className="text-2xl font-semibold text-[#2ce877]">
            INTERIOR COLLECTIONS
          </h1>
        </div>
      </div>

      {/* items */}
      <div class="flex items-center gap-2 w-fit mx-30 mb-20">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative w-80">
            <figure>
              <img
                src="/resources/blue_sofa.webp"
                alt="Blue Sofa"
                className="w-full rounded-lg"
              />
            </figure>
            <div className="absolute bottom-16 left-4 ">
              <h1 className="text-2xl font-semibold drop-shadow-md">
                BLUE SOFA
              </h1>
              <h1 className="text-lg font-medium drop-shadow-md">$230.00</h1>
            </div>
          </div>

          {/* 2 */}
          <div className="relative w-80">
            <figure>
              <img
                src="/resources/fabric_sofa_1.webp"
                alt="fabric Sofa"
                className="w-full rounded-lg"
              />
            </figure>
            <div className="absolute bottom-16 left-4 ">
              <h1 className="text-2xl font-semibold drop-shadow-md">
                FABRIC SOFA
              </h1>
              <h1 className="text-lg font-medium drop-shadow-md">$320.00</h1>
            </div>
          </div>
          {/* 3 */}
          <div className="relative w-80">
            <figure>
              <img
                src="/resources/fabric_sofa_2.webp"
                alt="fabric Sofa"
                className="w-full rounded-lg"
              />
            </figure>
            <div className="absolute bottom-16 left-4 ">
              <h1 className="text-2xl font-semibold drop-shadow-md">
                FABRIC SOFA
              </h1>
              <h1 className="text-lg font-medium drop-shadow-md">$240.00</h1>
            </div>
          </div>
          {/* 4 */}
          <div className="relative w-80">
            <figure>
              <img
                src="/resources/wooden_table.webp"
                alt="wooden table"
                className="w-full rounded-lg"
              />
            </figure>
            <div className="absolute bottom-16 left-4 ">
              <h1 className="text-2xl font-semibold drop-shadow-md">
                WOODEN TABLE
              </h1>
              <h1 className="text-lg font-medium drop-shadow-md">$260.00</h1>
            </div>
          </div>
        </div>
        {/* 5 */}
        <div className="relative w-80 ml-2">
          <figure>
            <img
              src="/resources/long_lamp.webp"
              alt="long lamp"
              className="w-full rounded-lg"
            />
          </figure>
          <div className="absolute bottom-16 left-4 ">
            <h1 className="text-2xl font-semibold drop-shadow-md">LONG LAMP</h1>
            <h1 className="text-lg font-medium drop-shadow-md">$150.00</h1>
          </div>
        </div>
        <div className="flex-row items-center">
          {/* 6 */}
          <div className="relative w-80 mb-4">
            <figure>
              <img
                src="/resources/wooden_sofa.webp"
                alt="wooden Sofa"
                className="w-full rounded-lg"
              />
            </figure>
            <div className="absolute bottom-16 left-4 ">
              <h1 className="text-2xl font-semibold drop-shadow-md">
                WOODEN SOFA
              </h1>
              <h1 className="text-lg font-medium drop-shadow-md">$190.00</h1>
            </div>
          </div>
          {/* 7 */}
          <div className="relative w-80">
            <figure>
              <img
                src="/resources/table_light.webp"
                alt="table light"
                className="w-full rounded-lg"
              />
            </figure>
            <div className="absolute bottom-16 left-4 ">
              <h1 className="text-2xl font-semibold drop-shadow-md">
                TABLE LIGHT
              </h1>
              <h1 className="text-lg font-medium drop-shadow-md">$330.00</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestCollection;
