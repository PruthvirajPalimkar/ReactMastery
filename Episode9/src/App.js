import ReactDOM from 'react-dom/client'
import Header from "../components/Header"
/**** Planning
 * Header
 *  -Logo
 *  -Nav Items
 * Body
 *  -Search
 *  -RestaurantContainer
 *      RestaurantCard
 * Footer
 *  -Copy Right
 *  -Links
 *  -Address
 *  -Contact
 */

const AppLayout = () => {
    return(
        <Header/>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<AppLayout/>)
export default AppLayout;