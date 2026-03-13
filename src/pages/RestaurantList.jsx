import React, { useEffect, useState } from "react";
import axios from "axios";

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);

  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [category, setCategory] = useState("");

  const fetchRestaurants = () => {
    axios
      .get("http://localhost:5000/api/restaurants", {
        params: {
          city,
          district,
          category,
        },
      })
      .then((res) => {
        setRestaurants(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchRestaurants();
  }, [city, district, category]);

  return (
    <div className="bg-gray-100 min-h-screen py-6">
      <div className="max-w-6xl mx-auto flex gap-6">
        {/* SIDEBAR */}

        <div className="w-1/4 bg-white p-4 rounded shadow">
          <select
            className="w-full border p-2 mb-3"
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">Tỉnh / Thành phố</option>
            <option value="Đà Nẵng">Đà Nẵng</option>
            <option value="Hà Nội">Hà Nội</option>
            <option value="Hồ Chí Minh">HCM</option>
          </select>

          <select
            className="w-full border p-2 mb-4"
            onChange={(e) => setDistrict(e.target.value)}
          >
            <option value="">Quận / Huyện</option>
            <option value="Hải Châu">Hải Châu</option>
            <option value="Sơn Trà">Sơn Trà</option>
            <option value="Thanh Khê">Thanh Khê</option>
          </select>

          <h3 className="font-semibold mb-2">LOẠI ẨM THỰC</h3>

          <div className="space-y-2 text-sm">
            <label>
              <input
                type="radio"
                name="category"
                value="Lẩu"
                onChange={(e) => setCategory(e.target.value)}
              />{" "}
              Lẩu
            </label>

            <label>
              <input
                type="radio"
                name="category"
                value="Nướng"
                onChange={(e) => setCategory(e.target.value)}
              />{" "}
              Nướng
            </label>

            <label>
              <input
                type="radio"
                name="category"
                value="Món Nhật"
                onChange={(e) => setCategory(e.target.value)}
              />{" "}
              Món Nhật
            </label>

            <label>
              <input
                type="radio"
                name="category"
                value="Món Hàn"
                onChange={(e) => setCategory(e.target.value)}
              />{" "}
              Món Hàn
            </label>
          </div>
        </div>

        {/* LIST RESTAURANT */}

        <div className="flex-1 bg-white p-4 rounded shadow">
          <div className="flex justify-between mb-4">
            <p>Có {restaurants.length} nhà hàng</p>

            <select className="border p-1">
              <option>Sắp xếp</option>
              <option>Đánh giá cao</option>
              <option>Mới nhất</option>
            </select>
          </div>

          {restaurants.map((item) => (
            <div key={item._id} className="flex gap-4 border-t py-4">
              <img
                src={`http://localhost:5000/${item.image}`}
                alt={item.name}
                className="w-48 h-36 object-cover rounded"
              />

              <div>
                <h3 className="font-semibold text-lg">{item.name}</h3>

                <p className="text-gray-500 text-sm">{item.address}</p>

                <p className="text-yellow-500 mt-1">⭐ {item.rating || 4.5}</p>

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
