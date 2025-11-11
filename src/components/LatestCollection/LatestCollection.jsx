import { motion } from "framer-motion";
import { useState } from "react"; // 💚 Added
import SectionTitle from "../SectionTitle/SectionTitle";

const LatestCollection = () => {
  // 💚 Added: Track selected category
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  // 💚 Added: All items (your original 7)
  const allItems = [
    {
      img: "/resources/blue_sofa.webp",
      title: "BLUE SOFA",
      price: "$230.00",
      category: "WOOD FURNITURE",
    },
    {
      img: "/resources/fabric_sofa_1.webp",
      title: "FABRIC SOFA",
      price: "$320.00",
      category: "MODERN FURNITURE",
    },
    {
      img: "/resources/fabric_sofa_2.webp",
      title: "FABRIC SOFA",
      price: "$240.00",
      category: "INTERIOR COLLECTIONS",
    },
    {
      img: "/resources/wooden_table.webp",
      title: "WOODEN TABLE",
      price: "$260.00",
      category: "WOOD FURNITURE",
    },
    {
      img: "/resources/long_lamp.webp",
      title: "LONG LAMP",
      price: "$150.00",
      category: "MODERN FURNITURE",
    },
    {
      img: "/resources/wooden_sofa.webp",
      title: "WOODEN SOFA",
      price: "$190.00",
      category: "MODERN FURNITURE",
    },
    {
      img: "/resources/table_light.webp",
      title: "TABLE LIGHT",
      price: "$330.00",
      category: "INTERIOR COLLECTIONS",
    },
  ];

  // 💚 Added: Filter items based on selected category
  const filteredItems =
    selectedCategory === "ALL"
      ? allItems
      : allItems.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex items-center gap-10 ml-50"
      >
        <SectionTitle
          subHeading={"LATEST COLLECTIONS"}
          heading={"HANDCRAFTED FURNITURES"}
        ></SectionTitle>

        {/* 💚 Modified: Added click + active color */}
        <div className="flex items-center gap-10 mr-50">
          {[
            "ALL",
            "WOOD FURNITURE",
            "MODERN FURNITURE",
            "INTERIOR COLLECTIONS",
          ].map((text, i) => (
            <motion.h1
              key={i}
              onClick={() => setSelectedCategory(text)} // 💚 Added
              className={`text-2xl font-semibold cursor-pointer transition-all duration-300 ${
                selectedCategory === text ? "text-[#2ce877]" : "text-black"
              }`}
            >
              {text}
            </motion.h1>
          ))}
        </div>
      </motion.div>

      {/* Items Section */}
      <div className="flex items-center gap-2 w-fit mx-30 mb-20">
        {/* Left Grid (first 4) */}
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.slice(0, 4).map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative w-80"
            >
              <figure>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full rounded-lg"
                />
              </figure>
              <div className="absolute bottom-16 left-4">
                <h1 className="text-2xl font-semibold drop-shadow-md">
                  {item.title}
                </h1>
                <h1 className="text-lg font-medium drop-shadow-md">
                  {item.price}
                </h1>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Middle item (5th) */}
        {filteredItems[4] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="relative w-80 ml-2"
          >
            <figure>
              <img
                src={filteredItems[4].img}
                alt={filteredItems[4].title}
                className="w-full rounded-lg"
              />
            </figure>
            <div className="absolute bottom-16 left-4">
              <h1 className="text-2xl font-semibold drop-shadow-md">
                {filteredItems[4].title}
              </h1>
              <h1 className="text-lg font-medium drop-shadow-md">
                {filteredItems[4].price}
              </h1>
            </div>
          </motion.div>
        )}

        {/* Right column (6th and 7th) */}
        <div className="flex-row items-center">
          {filteredItems.slice(5, 7).map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 + i * 0.2 }}
              viewport={{ once: true }}
              className={`relative w-80 ${i === 0 ? "mb-4" : ""}`}
            >
              <figure>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full rounded-lg"
                />
              </figure>
              <div className="absolute bottom-16 left-4">
                <h1 className="text-2xl font-semibold drop-shadow-md">
                  {item.title}
                </h1>
                <h1 className="text-lg font-medium drop-shadow-md">
                  {item.price}
                </h1>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestCollection;
