import { useEffect, useState } from "react";

const AboutSection = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/aboutSection.json")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);
  return (
    <div className="py-44 bg-[#B7E5CD] mb-10">
      <div className="flex items-center justify-around mx-44 ">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex-col items-center justify-center border-2 border-y-0 border-l-0 border-white px-8"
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
