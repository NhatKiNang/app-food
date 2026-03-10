import React from "react";

const AdvancedSearch = () => {
  return (
    <div className="bg-orange-500 p-4 rounded-xl mx-6 flex gap-4">
      <select className="px-3 py-2 rounded">
        <option>Tỉnh / Thành phố</option>
      </select>

      <select className="px-3 py-2 rounded">
        <option>Quận / Huyện</option>
      </select>

      <select className="px-3 py-2 rounded">
        <option>Khoảng giá</option>
      </select>

      <select className="px-3 py-2 rounded">
        <option>Loại hình ẩm thực</option>
      </select>

      <select className="px-3 py-2 rounded">
        <option>Loại hình phục vụ</option>
      </select>

      <button className="bg-white text-orange-500 px-4 rounded">
        Tìm kiếm nhanh
      </button>
    </div>
  );
};

export default AdvancedSearch;
