import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [keyword, setKeyword] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  // Hàm load user
  const loadUser = () => {
    const savedUser = localStorage.getItem("user");
    setUser(savedUser ? JSON.parse(savedUser) : null);
  };

  // Load user khi mở trang
  useEffect(() => {
    loadUser();
  }, []);

  const handleSearch = () => {
    if (!keyword.trim()) return;
    navigate(`/search?q=${keyword}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);

    navigate("/");
  };

  return (
    <div className="bg-orange-500 px-8 py-3 flex items-center justify-between">
      {/* LOGO */}
      <h1
        className="text-white text-2xl font-bold cursor-pointer"
        onClick={() => {
          loadUser(); // cập nhật user khi quay về home
          navigate("/");
        }}
      >
        DaNangFood
      </h1>

      {/* SEARCH */}
      <div className="flex w-1/2 bg-white rounded-full overflow-hidden shadow">
        <input
          type="text"
          placeholder="Tìm kiếm nhà hàng phù hợp..."
          className="flex-1 px-4 py-2 outline-none"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <button
          onClick={handleSearch}
          className="bg-orange-500 text-white px-5"
        >
          🔍
        </button>
      </div>

      {/* RIGHT MENU */}
      <div className="flex items-center gap-6 text-white">
        <span className="hidden md:block">Hotline: 1900.2280</span>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="bg-white text-orange-500 px-4 py-2 rounded font-semibold">
              👤 {user.name || user.email}
            </span>

            <button
              onClick={handleLogout}
              className="bg-white text-orange-500 px-4 py-2 rounded"
            >
              Đăng xuất
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-white text-orange-500 px-4 py-2 rounded font-semibold"
          >
            Đăng nhập
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;
