import { useEffect } from "react"
const RestaurantMenu = () =>{
    
    const fetchData = async () =>{
        try {
            const response = await fetch('https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.38430&lng=78.45830&restaurantId=1287595&catalog_qa=undefined&query=Biryani');
            console.log("response: ", response)

console.log("status:", response.status);

const text = await response.text();

console.log("raw response:", text);

if (!text) {
  throw new Error("Empty response");
}

const json = JSON.parse(text);

console.log("parsed json:", json);
        } catch(err) {
            console.log("Error is: ", err);
        }
    }

    useEffect(() => {
        fetchData();
    },[])
    return (
        <div>
            <h1>Restaurant Menu</h1>
            <h2>Menu</h2>
            <p>Biryani</p>
            <p>Kabab</p>
        </div>
    )
}

export default RestaurantMenu;