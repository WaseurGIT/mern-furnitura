import React, { useEffect, useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";

const News = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch("/news.json")
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, []);

  return (
    <div className="my-50">
      <SectionTitle
        subHeading={"Internal Design"}
        heading={"LATEST NEWS AND BLOGS"}
      ></SectionTitle>

      <h1 className="text-center">
        Magna aliqua. Quis ipsum suspendisse <br /> ultrices gravida. Risus
        commodo viverra
      </h1>
      <div className="flex items-center justify-center gap-3 mt-8">
        {news.map((newsItem) => (
          <div className="card bg-base-100 w-[450px] shadow-sm">
            <figure className="relative overflow-hidden  shadow-md hover:shadow-xl transition-all duration-500 ease-in-out group">
              <img
                src={newsItem.newsImage}
                alt="Shoes"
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
