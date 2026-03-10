import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8 p-10">
        {/* Logo + mô tả */}
        <div>
          <h1 className="text-3xl font-bold text-orange-500">DaNangFood</h1>
          <p className="text-gray-400 mt-3">
            Nền tảng tìm kiếm và đặt bàn nhà hàng nhanh chóng, tiện lợi và nhiều
            ưu đãi hấp dẫn.
          </p>
        </div>

        {/* Liên kết */}
        <div>
          <h3 className="font-bold mb-3">Khám phá</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Trang chủ</li>
            <li>Nhà hàng</li>
            <li>Ưu đãi</li>
            <li>Liên hệ</li>
          </ul>
        </div>

        {/* Hỗ trợ */}
        <div>
          <h3 className="font-bold mb-3">Hỗ trợ</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Câu hỏi thường gặp</li>
            <li>Chính sách bảo mật</li>
            <li>Điều khoản dịch vụ</li>
          </ul>
        </div>

        {/* Liên hệ */}
        <div>
          <h3 className="font-bold mb-3">Liên hệ</h3>

          <p className="text-gray-400">Hotline: 1900 1510</p>

          <p className="text-gray-400 mt-2">
            Email: nguyenquangnhat1510@gmail.com
          </p>

          <p className="text-gray-400 mt-2">Đà Nẵng, Việt Nam</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-400">
        © 2026 DaNangFood. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
