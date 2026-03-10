import { useEffect, useState } from "react";
import axios from "axios";

const AdminRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/restaurants")
      .then((res) => setRestaurants(res.data));
  }, []);

  const deleteRestaurant = async (id) => {
    await axios.delete(`http://localhost:5000/api/restaurants/${id}`);

    setRestaurants(restaurants.filter((r) => r._id !== id));
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Quản lý nhà hàng</h1>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Tên</th>
            <th>Địa chỉ</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {restaurants.map((r) => (
            <tr key={r._id} className="border-t">
              <td className="p-2">{r.name}</td>
              <td>{r.address}</td>

              <td>
                <button className="bg-blue-500 text-white px-3 py-1 mr-2 rounded">
                  Sửa
                </button>

                <button
                  onClick={() => deleteRestaurant(r._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminRestaurants;
