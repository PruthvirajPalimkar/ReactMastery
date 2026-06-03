import {LOGO_URL} from '../utils/constants';
import {useState, useEffect} from 'react'
import { Link } from "react-router-dom";

export const Header = () => {
    const [login, setLogin] = useState(false)

    const handleLoginBtn = () => {
        setLogin(!login);
    }
    
    return (
        <div className="header">
            <div className="logo-container">
            <img className="logo" src = {LOGO_URL}/>
            </div>
            <div className="nav-items">
                <ul>
                    <li><Link to = '/'>Home</Link></li>
                    <li><Link to = '/about'>About</Link></li>
                    <li><Link to = '/contact'>Contact</Link></li>
                    <li>Cart</li>
                    <button className="filter-btn" onClick={handleLoginBtn}>{login ? "Logout" : "Login"}</button>
                </ul>
            </div>
        </div>
    )
}

export default Header;