import React from "react";
import { useNavigate } from "react-router-dom";

const restaurants = [
  {
    id: 1,
    name: "Nhà hàng BBQ Garden",
    address: "123 Lê Đình Lý, Tp Đà Nẵng",
    img: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee",
  },
  {
    id: 2,
    name: "Lẩu Phố",
    address: "45 Nguyễn Chí Thanh, Tp Đà Nẵng",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947",
  },
  {
    id: 3,
    name: "Sushi Tokyo",
    address: "88 Tiểu La, Tp Đà Nẵng",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754",
  },
  {
    id: 4,
    name: "Nhà hàng Hải Sản Biển Đông",
    address: "12 Phan Tứ, Đà Nẵng",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  },
];

const RecommendedRestaurants = () => {
  const navigate = useNavigate();
  return (
    <div className="mt-10">
      {/* TOP THEO KHU VỰC */}
      <h2 className="text-xl font-bold m-6">Nhà hàng gần biển</h2>

      <div className="grid grid-cols-4 gap-4 px-6">
        {restaurants.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden"
          >
            <img src={item.img} className="w-full h-40 object-cover" />

            <div className="p-3">
              <h3 className="font-semibold">{item.name}</h3>

              <button className="bg-orange-500 text-white px-3 py-1 rounded mt-2">
                Đặt bàn ngay
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* NHÀ HÀNG ĐỀ XUẤT */}

      <div className="flex justify-between items-center mt-10 px-6">
        <h2 className="text-xl font-bold">Nhà hàng đề xuất</h2>

        <button
          onClick={() => navigate("/restaurants")}
          className="text-red-500"
        >
          Xem thêm
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 px-6 mt-4">
        {restaurants.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden"
          >
            <img src={item.img} className="w-full h-40 object-cover" />

            <div className="p-3">
              <h3 className="font-semibold">{item.name}</h3>

              <p className="text-sm text-gray-500">{item.address}</p>

              <p className="text-red-500 text-sm mt-1">Ưu đãi đặc biệt</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedRestaurants;
