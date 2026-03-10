import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";

const SearchPage = () => {
  const [restaurants, setRestaurants] = useState([]);

  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const keyword = query.get("q");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/restaurants/search?q=${keyword}`)
      .then((res) => {
        setRestaurants(res.data);
      })
      .catch((err) => console.log(err));
  }, [keyword]);

  return (
    <div>
      <Header />

      <div className="max-w-7xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">KẾT QUẢ TÌM KIẾM: {keyword}</h2>

        <div className="grid grid-cols-4 gap-6">
          {restaurants.map((item) => (
            <div key={item._id} className="bg-white shadow rounded-lg">
              <img
                src={`http://localhost:5000/${item.image}`}
                className="h-48 w-full object-cover rounded-t-lg"
              />

              <div className="p-3">
                <h3 className="font-bold">{item.name}</h3>

                <p className="text-gray-500 text-sm">{item.address}</p>

                <div className="mt-2">
                  {item.partner ? (
                    <span className="border border-red-500 text-red-500 px-3 py-1 rounded-full text-sm">
                      Đã hợp tác
                    </span>
                  ) : (
                    <span className="border border-gray-500 text-gray-500 px-3 py-1 rounded-full text-sm">
                      Chưa hợp tác
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {restaurants.length === 0 && (
          <p className="text-gray-500 mt-6">Không tìm thấy nhà hàng</p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
