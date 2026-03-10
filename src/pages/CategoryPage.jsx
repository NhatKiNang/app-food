import { useParams } from "react-router-dom";

const restaurants = [
  {
    id: 1,
    name: "1981 - Huỳnh Thúc Kháng",
    address: "43 Huỳnh Thúc Kháng, Đà Nẵng",
    category: "Hải sản",
    price: "$$$$",
    status: "Đang hoạt động",
    image: "/images/nhahang1.jpg",
  },
  {
    id: 2,
    name: "4Q Restaurant",
    address: "107 Phan Đình Phùng, Đà Nẵng",
    category: "Hải sản",
    price: "$$$$",
    status: "Đã hợp tác",
    image: "/images/nhahang2.jpg",
  },
];

export default function CategoryPage() {
  const { name } = useParams();

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-[1200px] mx-auto py-4 text-gray-500 text-sm">
        Trang chủ / {name}
      </div>

      <div className="max-w-[1200px] mx-auto flex gap-6">
        {/* Sidebar */}
        <div className="w-[250px] bg-white rounded-xl shadow p-4 h-fit">
          <h3 className="font-bold mb-4">Loại hình ẩm thực</h3>

          <div className="space-y-2 text-sm">
            <label className="flex gap-2">
              <input type="checkbox" /> Lẩu
            </label>

            <label className="flex gap-2">
              <input type="checkbox" /> Nướng
            </label>

            <label className="flex gap-2">
              <input type="checkbox" /> Hải sản
            </label>

            <label className="flex gap-2">
              <input type="checkbox" /> Món Hàn
            </label>

            <label className="flex gap-2">
              <input type="checkbox" /> Món Nhật
            </label>
          </div>
        </div>

        {/* Restaurant list */}
        <div className="flex-1">
          {/* Header */}
          <div className="bg-white rounded-xl shadow p-4 mb-4 flex justify-between items-center">
            <p className="font-semibold">
              Có {restaurants.length} nhà hàng phù hợp
            </p>

            <select className="border rounded-lg px-3 py-1">
              <option>Sắp xếp</option>
              <option>Mới nhất</option>
              <option>Đánh giá cao</option>
            </select>
          </div>

          {/* Restaurant card */}
          <div className="space-y-4">
            {restaurants.map((res) => (
              <div
                key={res.id}
                className="bg-white rounded-xl shadow p-4 flex gap-4 hover:shadow-lg transition"
              >
                <img
                  src={res.image}
                  className="w-[220px] h-[150px] object-cover rounded-lg"
                />

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{res.name}</h3>

                    <p className="text-gray-500 text-sm">{res.address}</p>

                    <p className="text-gray-600 text-sm mt-1">
                      {res.category} • Gọi món {res.price}
                    </p>
                  </div>

                  <div>
                    <span className="border border-red-500 text-red-500 px-3 py-1 rounded-full text-sm">
                      {res.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
