import React, { useEffect, useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import { motion } from "framer-motion";

const News = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch("/news.json")
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, []);

  // Animation variants
  const fadeDown = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0 },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="my-50">
      {/* Animate Section Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeDown}
      >
        <SectionTitle
          subHeading={"Internal Design"}
          heading={"LATEST NEWS AND BLOGS"}
        />
      </motion.div>

      {/* Animate paragraph */}
      <motion.h1
        className="text-center"
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeDown}
      >
        Magna aliqua. Quis ipsum suspendisse <br /> ultrices gravida. Risus
        commodo viverra
      </motion.h1>

      {/* Animate News Cards */}
      <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
        {news.map((newsItem, index) => (
          <motion.div
            key={newsItem.id}
            className="card bg-base-100 w-[450px] shadow-sm"
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <figure className="relative overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 ease-in-out group">
              <img
                src={newsItem.newsImage}
                alt={newsItem.newsTitle}
                className="w-full h-64 object-cover transform group-hover:scale-110 group-hover:rotate-1 transition-transform duration-500 ease-in-out"
              />
            </figure>
            <h1 className="ml-7 mt-2">{newsItem.date}</h1>
            <div className="card-body">
              <h2 className="card-title text-3xl my-5">{newsItem.newsTitle}</h2>
              <p>{newsItem.description}</p>
              <button className="bg-black h-10 mx-20 text-white my-5">
                Read More
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default News;
