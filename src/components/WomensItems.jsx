import React, { useContext } from 'react';
import Navbar from './Navbar';
import { Womens } from '../ProductList';
import { CartContext } from './Context/CartContext';
import './ProductList.css';
import { toast } from 'react-toastify';

const WomensItems = () => {
  const { cart, handleCart, increaseQuantity, decreaseQuantity } = useContext(CartContext);

  return (
    <div>
      <Navbar />
      <div className="category-headings">Womens Collection</div>

      <div className="products-container">
        {Womens.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.brand} />
            <span className="brand">{product.brand}</span>
            <span className="product-description">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, reiciendis dolorem
              commodi quia aspernatur pariatur.
            </span>

            <div className="price-div">
              <div className="price-item">
                <span className="price symbol">₹</span>
                <span className="price">{product.price}</span>
              </div>

              <div className="add-to-cart">
                {cart.some((cartItem) => cartItem.id === product.id) ? (
                  <div className="counter">
                    <button
                      className="counter-btn"
                      onClick={() => decreaseQuantity(product)}
                    >
                      -
                    </button>
                    <span className="counter-value">
                      {cart.find((cartItem) => cartItem.id === product.id)?.quantity}
                    </span>
                    <button
                      className="counter-btn"
                      onClick={() => increaseQuantity(product)}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    className="addtocart"
                    onClick={() => {handleCart(product),toast.success(" Item Added to Cart!", { position: "bottom-center" });}}
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WomensItems;
