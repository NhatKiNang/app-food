import React from "react";

const promos = [
  {
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1",
    title: "Bò Nhúng Dấm 275",
  },
  {
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    title: "Hải Sản Biển Đông",
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    title: "Đệ Nhất Quán",
  },
];

const PromoSlider = () => {
  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {promos.map((item, index) => (
        <div key={index} className="bg-orange-400 rounded-lg p-4 text-white">
          <img
            src={item.img}
            className="rounded-lg mb-2 h-40 w-full object-cover"
          />

          <h2 className="font-bold">{item.title}</h2>

          <p className="text-2xl font-bold">Giảm 10%</p>

          <button className="bg-white text-orange-500 px-4 py-2 rounded mt-2">
            Đặt bàn ngay
          </button>
        </div>
      ))}
    </div>
  );
};

export default PromoSlider;
