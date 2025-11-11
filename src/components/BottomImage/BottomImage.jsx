import React, { useEffect, useState } from "react";

const BottomImage = () => {
  const [bottomImages, setBottomImages] = useState([]);

  useEffect(() => {
    fetch("/bottomImage.json")
      .then((res) => res.json())
      .then((data) => setBottomImages(data));
  }, []);
  return (
    <div className="flex items-center justify-center w-full">
      {bottomImages.map((bottomImage) => (
        <div key={bottomImage.id}>
          <img src={bottomImage.bottomImage} alt="" className="w-64 h-50" />
        </div>
      ))}
    </div>
  );
};

export default BottomImage;
