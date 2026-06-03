import {RestaurantCard} from './RestaurantCard';
import {useState, useEffect} from "react"
import {Shimmer} from './Shimmer';

export const Body = () => {
    const [listRestaurant, setListrestaurant] = useState([]);
    

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
      try {
        const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.3843&lng=78.4583&collection=83639&tags=layout_CCS_Biryani&sortBy=&filters=&type=rcv2&offset=0&page_type=null");
        const json = await response.json();

        const restaurants = json.data.cards
          .filter(
            (card) =>
              card?.card?.card?.["@type"] ===
              "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
          )
          .map((item) => item.card.card.info);

        setListrestaurant(restaurants);
      } catch (err) {
        console.log(err);
      }
    };

    return (
        <div className="body">
            <button className="filter-btn" onClick={() => {
                const filteredList = listRestaurant.filter(res => res.avgRating > 4.1);
                setListrestaurant(filteredList);
            }}>
              Top Rated Restaurants
            </button>
            {listRestaurant.length == 0 && <Shimmer/>}
            <div className="res-container">
              {listRestaurant.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    resData={restaurant}
                  />
              ))}
            </div>
        </div>
    )
}