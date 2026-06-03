import { CDN_URL } from "../utils/constants";

export const RestaurantCard = ({ resData }) => {
  const {
    name,
    cuisines,
    avgRating,
    cloudinaryImageId,
    sla,
  } = resData;

  return (
    <div
      className="restaurant-card"
      style={{ backgroundColor: "#f0f0f0" }}
    >
      <img
        className="card-img"
        src={`${CDN_URL}${cloudinaryImageId}`}
        alt={name}
      />

      <h3>{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>{avgRating}</h4>
      <h4>{sla?.deliveryTime} mins</h4>
    </div>
  );
};