import { useNavigate } from "react-router-dom";

const RestaurantCard = ({ id, name, img }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow rounded-lg">
      <img src={img} className="h-48 w-full object-cover rounded-t-lg" />

      <div className="p-3">
        <h3 className="font-bold">{name}</h3>

        <button
          onClick={() => navigate(`/restaurant/${id}`)}
          className="bg-orange-500 text-white px-4 py-2 rounded mt-2"
        >
          Đặt bàn ngay
        </button>
      </div>
    </div>
  );
};

export default RestaurantCard;
