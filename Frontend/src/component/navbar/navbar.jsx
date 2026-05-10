import { useContext, useState } from "react"
import { assets } from "../../assets/assets"
import "./navbar.css"
import { Link, useNavigate } from "react-router-dom"
import PropTypes from 'prop-types';
import { StoreContext } from "../../context/storeContext";

const Navbar = ({ setLoginShow }) => {

  const navigate = useNavigate();

  const [Menu, setMenu] = useState("home")
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext)

  const logout = () => {
    localStorage.removeItem('token');
    setToken("");
    navigate("/");
  }

  return (

    <div className="navbar">
      <Link to='/'> <img className="logo" src={assets.logo} alt="Logo icon" /></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={() => { setMenu("home") }} className={Menu == "home" ? "active" : ""}>Home</Link>
        <a href="#explore-menu" onClick={() => { setMenu("menu") }} className={Menu == "menu" ? "active" : ""}>Menu</a>
        <a href="#app-download" onClick={() => { setMenu("mobile-app") }} className={Menu == "moblie-app" ? "active" : ""}>Mobile App</a>
        <a href="#footer" onClick={() => { setMenu("contact-us") }} className={Menu == "contact-us" ? "active" : ""}>Contact-us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to='/cart' onClick={() => setMenu("")}><img src={assets.basket_icon} alt="" /></Link>
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        {
          !token ? <button onClick={() => setLoginShow(true)}>Sign up</button> :
            <div className="navbar-profile">
              <img className="navbar-profile-icon" src={assets.profile_icon} alt="" />
              <ul className="navbar-profile-dropdown">
                <li><img src={assets.bag_icon} alt="" /><p>Order</p></li>
                <hr />
                <li onClick={logout} ><img src={assets.basket_icon} alt="" /><p>Logout</p></li>
              </ul>
            </div>
        }
      </div>
    </div>

  )
}

Navbar.propTypes = {
  setLoginShow: PropTypes.func

}

export default Navbar;

