import React, { useEffect, useState } from "react";
import { getLocations, getCategories, getServices } from "../api/filterApi";

const AdvancedSearch = () => {
  const [locations, setLocations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);

  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    getLocations().then((res) => setLocations(res.data));
    getCategories().then((res) => setCategories(res.data));
    getServices().then((res) => setServices(res.data));
  }, []);

  const handleCityChange = (e) => {
    const city = e.target.value;

    const location = locations.find((l) => l.city === city);

    if (location) {
      setDistricts(location.districts);
    }
  };

  return (
    <div className="bg-orange-500 p-4 flex gap-3">
      {/* City */}
      <select onChange={handleCityChange}>
        <option>Tỉnh / Thành phố</option>
        {locations.map((loc) => (
          <option key={loc._id}>{loc.city}</option>
        ))}
      </select>

      {/* District */}
      <select>
        <option>Quận / Huyện</option>
        {districts.map((d, index) => (
          <option key={index}>{d}</option>
        ))}
      </select>

      {/* Category */}
      <select>
        <option>Loại hình ẩm thực</option>
        {categories.map((c) => (
          <option key={c._id}>{c.name}</option>
        ))}
      </select>

      {/* Service */}
      <select>
        <option>Loại hình phục vụ</option>
        {services.map((s) => (
          <option key={s._id}>{s.name}</option>
        ))}
      </select>

      <button className="bg-white px-4 py-2 rounded">Tìm kiếm nhanh</button>
    </div>
  );
};

export default AdvancedSearch;
