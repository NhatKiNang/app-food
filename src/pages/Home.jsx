import React, { useEffect, useState } from "react";
import axios from "axios";

import PromoSlider from "../components/PromoSlider";
import AdvancedSearch from "../components/AdvancedSearch";
import RestaurantCard from "../components/RestaurantCard";
import RecommendedRestaurants from "../components/RecommendedRestaurants";
import CategorySection from "../components/CategorySection";

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/restaurants")
      .then((res) => {
        setRestaurants(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <PromoSlider />

      <AdvancedSearch />
      <CategorySection />

      <h2 className="text-xl font-bold m-6">Top Nhà hàng theo khu vực</h2>

      <div className="grid grid-cols-4 gap-4 px-6">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant._id}
            name={restaurant.name}
            img={`http://localhost:5000/uploads/${restaurant.image}`}
          />
        ))}
      </div>

      <RecommendedRestaurants />
    </div>
  );
};

export default Home;
