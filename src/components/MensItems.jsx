import React, { useContext } from 'react';
import Navbar from './Navbar';
import './ProductList.css';
import { Mens } from '../ProductList';
import { CartContext } from './Context/CartContext';
import { toast } from 'react-toastify';

const MensItems = () => {
  const { cart, handleCart, increaseQuantity, decreaseQuantity } = useContext(CartContext);

  return (
    <div>
        <Navbar/>
      <div className="category-headings">Mens Collection</div>

      <div className="products-container">
        {Mens.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.brand} />
            <span className="brand">{product.brand}</span>
            <span className="product-description">
              Lorem ipsum dolor sit amet consectetur adipisicing.
            </span>

            <div className="price-div">
              <div className="price-item">
                <span className="price symbol">₹</span>
                <span className="price">{product.price}</span>
              </div>

              <div className="add-to-cart">
                {cart.some(cartItem => cartItem.id === product.id) ? (
                  <div className="counter">
                    <button className="counter-btn" onClick={() => decreaseQuantity(product)}>-</button>
                    <span className="counter-value">
                      {cart.find(cartItem => cartItem.id === product.id)?.quantity}
                    </span>
                    <button className="counter-btn" onClick={() => increaseQuantity(product)}>+</button>
                  </div>
                ) : (
                  <button className="addtocart" onClick={() => {handleCart(product),toast.success(" Item Added to Cart!", { position: "bottom-center" });}}>
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MensItems;
