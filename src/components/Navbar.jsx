import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import mobile from "../assets/navbar/smartphone.png";
import question from "../assets/navbar/question.png";
import logo from "../assets/navbar/logo-full.svg";
import search from "../assets/navbar/search.png";
import camera from "../assets/navbar/add-photo.png";
import bag from "../assets/navbar/shopping-bag.png";
import heart from "../assets/navbar/heart.png";
import user from "../assets/navbar/user.png";
import Cart from "./Cart";
import { useStore } from "./Context/CartContext";



const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const cartOpen = () => {
        setIsOpen(false);
    }

    const { cart } = useStore()

    return (
        <>
            <nav className="nav-container">
                <div className="black-section">
                    <div className="sub-icons">
                        <div className="downoad">
                            <img src={mobile} /> <p>App Download</p>
                        </div>
                        <div className="help">
                            <img src={question} /> <p>Help</p>
                        </div>
                    </div>
                </div>
                <div className="page-nav">
                    <Link className="nykaa-logo" to="/">
                        <div className="nykaa-logo">
                            <img src={logo} />
                        </div>
                    </Link>
                    <div className="cat-list">
                        <Link to="/womens">Women</Link>
                        <Link to="/mens">Men</Link>
                        <Link to="/kids">Kids</Link>
                        <Link to="/home">Home</Link>
                        <a href="">All Brands</a>
                        <a href="">More</a>
                    </div>
                    <div className="right-nav">
                        <div className="custom-input">
                            <div className="input-container">
                                <div className="input-container-inner">
                                    <div className="icn">
                                        <img src={search} />
                                    </div>
                                    <input type="text" className="search" placeholder="Search for products, styles, brands" />
                                    <hr />
                                    <div className="camera-icn">
                                        <img src={camera} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="cart-list-ac">
                            <div className="usr-itm">
                                <div className="icon-name">
                                    <img src={user} />
                                    <span>Account</span>
                                </div>
                            </div>
                            <div className="usr-itm">
                                <div className="icon-name">
                                    <img src={heart} />
                                    <span>Wishlist</span>
                                </div>
                            </div>
                            <div className="usr-itm">
                                <div className="icon-name" onClick={() => { setIsOpen(true) }}>
                                    <img src={bag} />
                                    <span>Cart</span>
                                    {cart?.length > 0 && (
                                        <div className="cart-len">{cart.length}</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            {isOpen &&
                <Cart close={cartOpen} />
            }
        </>
    )
}
export default Navbar