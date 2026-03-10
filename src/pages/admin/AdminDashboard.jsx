import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-60 h-screen bg-gray-900 text-white p-5">
        <h2 className="text-xl font-bold mb-6">ADMIN PANEL</h2>

        <ul className="space-y-3">
          <li>
            <Link to="/admin/restaurants">Quản lý nhà hàng</Link>
          </li>

          <li>
            <Link to="/admin/users">Quản lý người dùng</Link>
          </li>

          <li>
            <Link to="/admin/bookings">Quản lý đặt bàn</Link>
          </li>
        </ul>
      </div>

      {/* Content */}

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="bg-white shadow p-6 rounded">
            <h3 className="text-xl font-bold">120</h3>
            <p>Nhà hàng</p>
          </div>

          <div className="bg-white shadow p-6 rounded">
            <h3 className="text-xl font-bold">540</h3>
            <p>Người dùng</p>
          </div>

          <div className="bg-white shadow p-6 rounded">
            <h3 className="text-xl font-bold">230</h3>
            <p>Đặt bàn</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
