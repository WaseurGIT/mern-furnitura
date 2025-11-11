import { useEffect, useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

const GetInTouch = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch("/client.json")
      .then((res) => res.json())
      .then((data) => setClients(data));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }} // Start from below with no visibility
      whileInView={{ opacity: 1, y: 0 }} // Fade in & move to normal position
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }} // Trigger once when 30% visible
    >
      <SectionTitle
        subHeading={"Get In Touch"}
        heading={"DELIGHTFUL CLIENTS"}
      ></SectionTitle>

      <div className="w-fit mx-auto my-30">
        <Swiper
          spaceBetween={40}
          slidesPerView={1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[Autoplay]}
          className="w-[700px]"
        >
          {clients.map((client) => (
            <SwiperSlide key={client.id}>
              <div className="flex items-center gap-10 justify-center">
                <div className="relative w-52 h-52">
                  <p className="w-full h-full bg-[#fab25a]"></p>
                  <img
                    src={client.img}
                    alt={client.name}
                    className="absolute top-5 left-5 w-48 h-48 object-cover"
                  />
                </div>

                <div className="max-w-md">
                  <h1 className="text-2xl text-center">{client.speech}</h1>
                  <h1 className="font-semibold text-center text-xl mt-5">
                    {client.name} -{" "}
                    <span className="font-normal">{client.designation}</span>
                  </h1>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </motion.div>
  );
};

export default GetInTouch;
