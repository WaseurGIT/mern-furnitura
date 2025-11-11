import React from "react";
import SectionTitle from "../SectionTitle/SectionTitle";

const Subscription = () => {
  return (
    <div className="mt-16">
      <SectionTitle
        subHeading={"Subscribe Our newsletter"}
        heading={""}
      ></SectionTitle>
      <div className="flex items-center justify-center">
        <input
          type="text"
          placeholder="Your mail id here"
          className="border-0 border-b-2 border-gray-400 w-[600px] pl-5 focus:outline-none focus:border-b-2 focus:border-black"
        />
      </div>

      <div className="flex items-center justify-center my-7">
        <button className="bg-[#15a328] text-white px-14 py-3">Send</button>
      </div>
    </div>
  );
};

export default Subscription;
