import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Lẩu - Nướng", img: "/images/cat1.png" },
  { name: "Hải sản", img: "/images/cat2.png" },
  { name: "Món Hàn", img: "/images/cat3.png" },
  { name: "Món Nhật", img: "/images/cat4.png" },
  { name: "Món Thái", img: "/images/cat5.png" },
  { name: "Món Âu Mỹ", img: "/images/cat6.png" },
];

export default function CategorySection() {
  const navigate = useNavigate();

  return (
    <div className="py-12 bg-gray-100">
      <div className="w-full px-8">
        <h2 className="text-2xl font-bold mb-8">Bạn đang tìm gì?</h2>

        <div className="grid grid-cols-3 gap-8">
          {categories.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(`/category/${item.name}`)}
              className="rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition duration-300 cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-[240px] object-cover"
              />

              <div className="text-center py-4 font-semibold text-lg">
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
