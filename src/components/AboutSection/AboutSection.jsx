import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutSection = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/aboutSection.json")
      .then((res) => res.json())
      .then((data) => setItems(data));

    // Initialize AOS
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <div className="py-44 bg-[#B7E5CD] mb-10">
      <div className="flex items-center justify-around mx-44">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="flex-col items-center justify-center border-2 border-y-0 border-l-0 border-white px-8"
            data-aos="fade-up" // 🔥 The magic happens here
            data-aos-delay={index * 150} // delay for a cascading effect
          >
            <img src={item.image} className="ml-2" />
            <h1 className="text-2xl">{item.title}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutSection;
