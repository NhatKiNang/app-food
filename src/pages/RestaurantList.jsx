import React, { useEffect, useState } from "react";
import axios from "axios";

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/restaurants")
      .then((res) => {
        setRestaurants(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen py-6">
      <div className="max-w-6xl mx-auto flex gap-6">
        {/* SIDEBAR FILTER */}
        <div className="w-1/4 bg-white p-4 rounded shadow">
          <select className="w-full border p-2 mb-3">
            <option>Tỉnh / Thành phố</option>
          </select>

          <select className="w-full border p-2 mb-4">
            <option>Quận / Huyện</option>
          </select>

          <h3 className="font-semibold mb-2">LOẠI HÌNH ẨM THỰC</h3>

          <div className="space-y-1 text-sm">
            <label className="block">
              <input type="checkbox" /> Lẩu
            </label>
            <label className="block">
              <input type="checkbox" /> Nướng
            </label>
            <label className="block">
              <input type="checkbox" /> Lẩu - Nướng
            </label>
            <label className="block">
              <input type="checkbox" /> Món Việt
            </label>
            <label className="block">
              <input type="checkbox" /> Món Nhật
            </label>
            <label className="block">
              <input type="checkbox" /> Món Hàn
            </label>
          </div>
        </div>

        {/* LIST RESTAURANT */}

        <div className="flex-1 bg-white p-4 rounded shadow">
          <div className="flex justify-between mb-4">
            <p>Có {restaurants.length} nhà hàng phù hợp</p>

            <select className="border p-1">
              <option>Sắp xếp</option>
            </select>
          </div>

          {restaurants.map((item) => (
            <div key={item._id} className="flex gap-4 border-t py-4">
              <img
                src={`http://localhost:5000/${item.image}`}
                className="w-48 h-36 object-cover rounded"
              />

              <div>
                <h3 className="font-semibold text-lg">{item.name}</h3>

                <p className="text-gray-500 text-sm">{item.address}</p>

                <p className="text-red-500 mt-2">{item.discount}</p>

                <button className="border border-red-500 text-red-500 px-3 py-1 rounded mt-2">
                  Đặt bàn
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantList;
