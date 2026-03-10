export default function RestaurantDetail() {
  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="max-w-[1200px] mx-auto flex gap-6">
        {/* Left */}
        <div className="flex-1">
          <img
            src="/images/nhahang2.jpg"
            className="w-full h-[400px] object-cover rounded-xl"
          />

          <h1 className="text-2xl font-bold mt-4">
            Giang Dung - 46/25 Thổ Quan
          </h1>

          <p className="text-gray-500">46/25 Thổ Quan, Đống Đa, Hà Nội</p>
        </div>

        {/* Right booking */}
        <div className="w-[300px] bg-white rounded-xl shadow p-4 h-fit">
          <h3 className="font-bold">Giang Dung - 46/25 Thổ Quan</h3>

          <p className="text-red-500 mt-1">Giảm 10%</p>

          <button className="bg-orange-500 text-white w-full py-2 rounded-lg mt-3">
            Đặt ngay
          </button>

          <p className="text-sm text-gray-500 mt-2">Hoặc gọi tới: 1900.2280</p>
        </div>
      </div>
    </div>
  );
}
