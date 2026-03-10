import React from "react";
import PromoSlider from "../components/PromoSlider";
import AdvancedSearch from "../components/AdvancedSearch";
import RestaurantCard from "../components/RestaurantCard";
import RecommendedRestaurants from "../components/RecommendedRestaurants";
import CategorySection from "../components/CategorySection";
const Home = () => {
  return (
    <div>
      <PromoSlider />

      <AdvancedSearch />
      <CategorySection />
      <h2 className="text-xl font-bold m-6">Top Nhà hàng theo khu vực</h2>

      <div className="grid grid-cols-4 gap-4 px-6">
        <RestaurantCard
          name="Nhà hàng Hải Sản"
          img="https://images.unsplash.com/photo-1551218808-94e220e084d2"
        />

        <RestaurantCard
          name="BBQ Garden"
          img="https://images.unsplash.com/photo-1528605248644-14dd04022da1"
        />

        <RestaurantCard
          name="Lẩu Phố"
          img="https://images.unsplash.com/photo-1555939594-58d7cb561ad1"
        />

        <RestaurantCard
          name="Sushi House"
          img="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
        />
      </div>

      <RecommendedRestaurants />
    </div>
  );
};

export default Home;
