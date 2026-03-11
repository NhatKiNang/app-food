import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [keyword, setKeyword] = useState("");
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  const navigate = useNavigate();

  // Load user từ localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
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
        onClick={() => navigate("/")}
      >
        DaNangFood{" "}
      </h1>
      ```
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
      <div className="flex items-center gap-6 text-white relative">
        <span className="hidden md:block">Hotline: 1900.2280</span>

        {user ? (
          <div className="relative">
            {/* USER BUTTON */}
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-2 bg-white text-orange-500 px-3 py-1 rounded"
            >
              👤 {user.name || user.email}
            </button>

            {/* DROPDOWN */}
            {showMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded shadow">
                <button
                  onClick={() => navigate("/profile")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </button>

                {user.role === "admin" && (
                  <button
                    onClick={() => navigate("/admin")}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Admin Dashboard
                  </button>
                )}

                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Đăng xuất
                </button>
              </div>
            )}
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
